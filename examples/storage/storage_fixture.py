"""Disposable single-process integrity/restore fixture, not a storage service."""
import hashlib
import json
import re
import shutil
import tempfile
import unittest
from pathlib import Path


def digest(data):
    return hashlib.sha256(data).hexdigest()


def artifact(root, key):
    if not isinstance(key, str) or not re.fullmatch(r'[a-f0-9]{64}', key):
        raise ValueError('invalid digest key')
    return root / key


def put(root, data):
    key = digest(data)
    with artifact(root, key).open('xb') as handle:
        handle.write(data)
    return key


def verify(root, manifest, expected_manifest):
    if digest(manifest) != expected_manifest:
        raise ValueError('untrusted manifest')
    rows = json.loads(manifest)
    if not isinstance(rows, list):
        raise ValueError('invalid manifest')
    seen = set()
    for row in rows:
        if set(row) != {'sha256', 'bytes'} or type(row['bytes']) is not int or row['bytes'] < 0:
            raise ValueError('invalid entry')
        key = row['sha256']
        path = artifact(root, key)
        if key in seen or path.is_symlink() or not path.is_file():
            raise ValueError('duplicate or missing regular artifact')
        seen.add(key)
        data = path.read_bytes()
        if len(data) != row['bytes'] or digest(data) != key:
            raise ValueError('artifact mismatch')
    if {p.name for p in root.iterdir()} != seen:
        raise ValueError('unexpected entry')
    return len(seen)


def restore(backup, target, manifest, expected_manifest):
    verify(backup, manifest, expected_manifest)
    target.mkdir()  # Refuse an existing destination.
    for row in json.loads(manifest):
        key = row['sha256']
        shutil.copyfile(artifact(backup, key), artifact(target, key))
    return verify(target, manifest, expected_manifest)


class StorageTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.source = self.root / 'source'
        self.source.mkdir()
        self.key = put(self.source, b'abc')
        self.other = put(self.source, b'fixture')
        self.manifest = json.dumps([
            {'sha256': self.key, 'bytes': 3},
            {'sha256': self.other, 'bytes': 7},
        ], sort_keys=True).encode('ascii')
        self.trusted = digest(self.manifest)
        self.backup = self.root / 'backup'
        shutil.copytree(self.source, self.backup)

    def test_known_sha256(self):
        self.assertEqual(self.key, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')

    def test_no_overwrite(self):
        with self.assertRaises(FileExistsError):
            put(self.source, b'abc')
        self.assertEqual(verify(self.source, self.manifest, self.trusted), 2)

    def test_restore_after_source_corruption(self):
        artifact(self.source, self.key).write_bytes(b'abd')
        with self.assertRaises(ValueError):
            verify(self.source, self.manifest, self.trusted)
        target = self.root / 'restored'
        self.assertEqual(restore(self.backup, target, self.manifest, self.trusted), 2)
        self.assertEqual(artifact(target, self.key).read_bytes(), b'abc')
        with self.assertRaises(FileExistsError):
            restore(self.backup, target, self.manifest, self.trusted)

    def test_corrupt_backup(self):
        artifact(self.backup, self.key).write_bytes(b'abd')
        target = self.root / 'restored'
        with self.assertRaises(ValueError):
            restore(self.backup, target, self.manifest, self.trusted)
        self.assertFalse(target.exists())

    def test_missing_and_extra(self):
        artifact(self.backup, self.key).unlink()
        with self.assertRaises(ValueError):
            verify(self.backup, self.manifest, self.trusted)
        shutil.copyfile(artifact(self.source, self.key), artifact(self.backup, self.key))
        (self.backup / 'unexpected').write_bytes(b'x')
        with self.assertRaises(ValueError):
            verify(self.backup, self.manifest, self.trusted)

    def test_manifest_tampering(self):
        with self.assertRaises(ValueError):
            verify(self.backup, b'[]', self.trusted)

    def test_invalid_key_and_symlink(self):
        with self.assertRaises(ValueError):
            artifact(self.backup, '../escape')
        path = artifact(self.backup, self.key)
        path.unlink()
        path.symlink_to(artifact(self.source, self.key))
        with self.assertRaises(ValueError):
            verify(self.backup, self.manifest, self.trusted)


if __name__ == '__main__':
    unittest.main(verbosity=2)
