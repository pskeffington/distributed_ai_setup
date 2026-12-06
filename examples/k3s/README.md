# Disposable K3s reference procedure

Scope: a newly provisioned isolated Linux VM or disposable host, amd64 or arm64, with supported kernel/cgroups and sufficient disk/RAM. One server only. No production state, no public ingress, no remote agent join, no persistent application volumes. IPv4-only pod/service network for this profile; host IPv6 still requires network acceptance. A single server with SQLite is not HA. This procedure has not been executed.

## 1. Prepare and verify assets

Use a clean staging directory. On an authorized Linux host with Python 3, curl and sha256sum, run the following from this directory. The script below only downloads to a new temporary directory, verifies byte hashes, and prints its path. It does not install or execute the binary. Inspect upstream release advisories and provenance before trusting artifacts.

```sh
set -eu
case "$(uname -m)" in
  x86_64) platform=amd64 ;;
  aarch64) platform=arm64 ;;
  *) echo 'unsupported reference architecture' >&2; exit 1 ;;
esac
stage=$(mktemp -d)
python3 - "$platform" <<'PY' > "$stage/assets.tsv"
import json, sys
with open("versions.lock.json", encoding="utf-8") as f:
    lock = json.load(f)
for asset in lock["platforms"][sys.argv[1]].values():
    print(asset["sha256"], asset["name"], lock["download_base"] + asset["name"], sep="\t")
PY
while IFS="$(printf '\t')" read -r digest name url; do
  curl --fail --show-error --location --proto '=https' --proto-redir '=https' \
    --output "$stage/$name" "$url"
  (cd "$stage" && printf '%s  %s\n' "$digest" "$name" | sha256sum -c -)
done < "$stage/assets.tsv"
printf 'Verified staging directory: %s\n' "$stage"
```

Retain the lock, artifact hash outputs, origin and release metadata. No automatic trust in a release merely because the checksum matches. Before continuing, review security advisories, confirm supported host and required kernel modules, and compare host/site/pod/service/overlay ranges. Apply Chapter 4 network gates. Ensure VM snapshot and independent console access. Record the host OS image digest, package/kernel versions and firewall policy separately.

## 2. Start the isolated server

Only on the authorized disposable VM, transfer the verified assets and config. Set STAGE to the verified directory and BINARY/ARCHIVE to the matching names in the lock. Recheck both SHA-256 values after transfer against the lock. Stop if /etc/rancher/k3s or /var/lib/rancher/k3s already contains state. Do not replace an existing installation. No remote install script or unreviewed installer is required for this foreground test.

```sh
test -n "${STAGE:?set verified staging directory}"
test -n "${BINARY:?set matching binary name}"
test -n "${ARCHIVE:?set matching image archive name}"
sudo test ! -e /etc/rancher/k3s
sudo test ! -e /var/lib/rancher/k3s
sudo install -d -m 0700 /etc/rancher/k3s /var/lib/rancher/k3s/agent/images
sudo install -m 0600 config.yaml /etc/rancher/k3s/config.yaml
sudo install -m 0644 "$STAGE/$ARCHIVE" /var/lib/rancher/k3s/agent/images/
sudo install -m 0755 "$STAGE/$BINARY" /usr/local/bin/k3s-dai-lab
sudo /usr/local/bin/k3s-dai-lab --version
sudo /usr/local/bin/k3s-dai-lab server --help
```

Confirm version exactly matches the lock and all config flags are supported. Check firewall before opening the server port. Start in a dedicated console:

```sh
sudo /usr/local/bin/k3s-dai-lab server --config /etc/rancher/k3s/config.yaml
```

In a second console on that VM, using its protected kubeconfig, check readiness:

```sh
sudo /usr/local/bin/k3s-dai-lab kubectl get nodes -o wide
sudo /usr/local/bin/k3s-dai-lab kubectl get pods -A
sudo /usr/local/bin/k3s-dai-lab kubectl get svc -A
sudo /usr/local/bin/k3s-dai-lab kubectl get --raw='/readyz'
```

Do not expose API, node or datastore ports externally. Verify kubeconfig mode 0600, effective listeners, no unexpected ingress/load balancer, CoreDNS readiness and network policy controller. No service daemon or reboot persistence is claimed.

## 3. Apply restricted namespace and policy

Run server dry-run for the Namespace first, then apply it. Namespace must exist before namespaced dry-run. Check the actual CoreDNS pod labels and namespace before applying DNS policy; stop if different.

```sh
sudo /usr/local/bin/k3s-dai-lab kubectl apply --dry-run=server -f namespace.json
sudo /usr/local/bin/k3s-dai-lab kubectl apply -f namespace.json
sudo /usr/local/bin/k3s-dai-lab kubectl -n kube-system get pods --show-labels
sudo /usr/local/bin/k3s-dai-lab kubectl apply --dry-run=server -f default-deny.json -f allow-dns.json
sudo /usr/local/bin/k3s-dai-lab kubectl apply -f default-deny.json -f allow-dns.json
```

The only workload network exception is cluster DNS, with both TCP/UDP 53 and combined namespace/pod selectors. DNS can still be an exfiltration path; use synthetic data only and restrict resolver upstream behavior in Chapter 4. NetworkPolicy enforcement is not established by API acceptance. Test actual positive and negative paths with controlled fixtures before any workload integration.

## 4. Run synthetic fixture only after image approval

The job template is deliberately non-deployable until a compatible OCI digest is selected, reviewed, imported and confirmed present in the node runtime. Use a shell-capable image that supports nonroot operation with a read-only root filesystem. No floating tag, public image pull or automatic download. The operator must supply APPROVED_IMAGE as the full registry/repository@sha256:<64 hex> identity and import that exact image using the reviewed offline process. Record its manifest digest and architecture, license and scan evidence.

```sh
: "${APPROVED_IMAGE:?approved digest required}"
python3 - "$APPROVED_IMAGE" <<'PY' > /tmp/dai-lab-job.json
import json, re, sys
image = sys.argv[1]
if not re.fullmatch(r"[^\s@]+@sha256:[0-9a-f]{64}", image):
    raise SystemExit("immutable image digest required")
with open("job.template.json", encoding="utf-8") as f:
    job = json.load(f)
job["spec"]["template"]["spec"]["containers"][0]["image"] = image
print(json.dumps(job))
PY
sudo /usr/local/bin/k3s-dai-lab kubectl apply --dry-run=server -f /tmp/dai-lab-job.json
sudo /usr/local/bin/k3s-dai-lab kubectl apply -f /tmp/dai-lab-job.json
sudo /usr/local/bin/k3s-dai-lab kubectl -n dai-lab wait --for=condition=complete job/arithmetic-fixture --timeout=120s
sudo /usr/local/bin/k3s-dai-lab kubectl -n dai-lab logs job/arithmetic-fixture
```

Expected output: fixture=42. A failed or timed-out job is a failed/blocked acceptance case, not a reason to weaken security. This fixture is not AI performance evidence.

## 5. Acceptance and recovery

Follow [cluster acceptance](../../validation/cluster-acceptance.md). Stop admission, retain sanitized evidence, stop the foreground server and restore the disposable VM snapshot or discard the authorized test VM only after confirming no needed data. Do not run broad uninstall/iptables reset commands against existing hosts. Exact release boot, image import, resource constraints, DNS, policy, negative admission, restart and recovery remain untested.

## Visual checkpoints

Use the [illustrated setup walkthrough](../../walkthrough/README.md#c-k3s-linux-reference-path) and capture IDs CAP-08–12. The optional Docker Desktop Kubernetes UI is a separate development profile, not the pinned K3s procedure.
