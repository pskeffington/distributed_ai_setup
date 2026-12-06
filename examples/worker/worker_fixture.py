"""Disposable protocol fixture; no listener, broker, database, or AI runtime."""
import hashlib
import json
import re
import socket
import ssl
import subprocess
import tempfile
import threading
import unittest
from pathlib import Path


def unique_object(pairs):
    obj = {}
    for key, value in pairs:
        if key in obj:
            raise ValueError("duplicate key")
        obj[key] = value
    return obj


def notification(raw):
    if len(raw) > 512:
        raise ValueError("oversized notification")
    obj = json.loads(raw.decode("ascii"), object_pairs_hook=unique_object)
    if not isinstance(obj, dict) or set(obj) != {"version", "job_id", "generation"}:
        raise ValueError("invalid fields")
    if obj["version"] != "1" or not isinstance(obj["job_id"], str) or not re.fullmatch(
        r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", obj["job_id"]
    ):
        raise ValueError("invalid identity")
    g = obj["generation"]
    if not isinstance(g, str) or not re.fullmatch(r"[1-9][0-9]{0,18}", g) or int(g) > 2**63 - 1:
        raise ValueError("invalid generation")
    return obj


def eligible(approved, report, job):
    return (approved and report["fresh"] and report["free_slots"] > 0
            and job["operation"] in report["operations"]
            and job["runtime_digest"] == report["runtime_digest"]
            and job["memory_bytes"] <= report["free_memory_bytes"])


def cert_fingerprint(path):
    der = ssl.PEM_cert_to_DER_cert(path.read_text())
    return hashlib.sha256(der).hexdigest()


def tls_exchange(root, allowed, client, hostname="fixture.invalid"):
    server = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    server.minimum_version = ssl.TLSVersion.TLSv1_3
    server.load_cert_chain(root / "server.crt", root / "server.key")
    server.load_verify_locations(root / "ca.crt")
    server.verify_mode = ssl.CERT_REQUIRED
    peer = ssl.create_default_context(cafile=str(root / "ca.crt"))
    peer.minimum_version = ssl.TLSVersion.TLSv1_3
    if client:
        peer.load_cert_chain(root / (client + ".crt"), root / (client + ".key"))
    left, right = socket.socketpair()
    left.settimeout(5)
    right.settimeout(5)
    errors = []

    def serve():
        try:
            with server.wrap_socket(left, server_side=True) as channel:
                fp = hashlib.sha256(channel.getpeercert(binary_form=True)).hexdigest()
                channel.sendall(b"A" if fp in allowed else b"D")
        except (OSError, ssl.SSLError) as exc:
            errors.append(exc)
        finally:
            left.close()

    worker = threading.Thread(target=serve)
    worker.start()
    try:
        with peer.wrap_socket(right, server_hostname=hostname) as channel:
            result = channel.recv(1)
    except (OSError, ssl.SSLError):
        result = b""
    finally:
        right.close()
        worker.join(6)
    if worker.is_alive():
        raise RuntimeError("TLS fixture did not terminate")
    return result if not errors else b""


class WorkerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(cls.temp.cleanup)
        cls.root = Path(cls.temp.name)

        def run(*args):
            subprocess.run(["openssl", *args], cwd=cls.root, check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

        run("req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
            "-subj", "/CN=fixture CA", "-keyout", "ca.key", "-out", "ca.crt",
            "-addext", "basicConstraints=critical,CA:TRUE",
            "-addext", "keyUsage=critical,keyCertSign,cRLSign")
        for name in ("server", "approved", "unknown"):
            run("req", "-newkey", "rsa:2048", "-nodes", "-subj", "/CN=" + name,
                "-keyout", name + ".key", "-out", name + ".csr")
            ext = "basicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\n"
            ext += "extendedKeyUsage=" + ("serverAuth\nsubjectAltName=DNS:fixture.invalid\n" if name == "server" else "clientAuth\n")
            (cls.root / "ext.cnf").write_text(ext)
            run("x509", "-req", "-in", name + ".csr", "-CA", "ca.crt", "-CAkey", "ca.key",
                "-CAcreateserial", "-days", "1", "-extfile", "ext.cnf", "-out", name + ".crt")
        cls.allowed = {cert_fingerprint(cls.root / "approved.crt")}

    def test_approved_identity(self):
        self.assertEqual(tls_exchange(self.root, self.allowed, "approved"), b"A")

    def test_trusted_but_unregistered(self):
        self.assertEqual(tls_exchange(self.root, self.allowed, "unknown"), b"D")

    def test_missing_client_cert(self):
        self.assertEqual(tls_exchange(self.root, self.allowed, None), b"")

    def test_wrong_hostname(self):
        self.assertEqual(tls_exchange(self.root, self.allowed, "approved", "wrong.invalid"), b"")

    def test_revoked_enrollment(self):
        self.assertEqual(tls_exchange(self.root, set(), "approved"), b"D")

    def test_notification(self):
        good = b'{"version":"1","job_id":"00000000-0000-4000-8000-000000000001","generation":"1"}'
        self.assertEqual(notification(good)["generation"], "1")
        for bad in (good.replace(b'"1"}', b'"0"}'), good.replace(b'"1"}', b'1}'),
                    good[:-1] + b',"command":"x"}', good[:-1] + b',"generation":"2"}', b'x' * 513):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                notification(bad)

    def test_eligibility(self):
        job = {"operation": "fixture", "runtime_digest": "a" * 64, "memory_bytes": 1024}
        report = {"fresh": True, "free_slots": 1, "operations": ["fixture"],
                  "runtime_digest": "a" * 64, "free_memory_bytes": 2048}
        self.assertTrue(eligible(True, report, job))
        self.assertFalse(eligible(False, report, job))
        for field, value in (("fresh", False), ("free_slots", 0), ("operations", []),
                             ("runtime_digest", "b" * 64), ("free_memory_bytes", 512)):
            self.assertFalse(eligible(True, {**report, field: value}, job))


if __name__ == "__main__":
    unittest.main(verbosity=2)
