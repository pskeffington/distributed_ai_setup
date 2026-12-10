# Disposable K3s reference procedure

Scope: a newly provisioned isolated Linux VM or disposable host, amd64 or arm64, with supported kernel/cgroups and sufficient disk/RAM. One server only. No production state, no public ingress, no remote agent join, no persistent application volumes. IPv4-only pod/service network for this profile; host IPv6 still requires network acceptance. A single server with SQLite is not HA. This procedure has not been executed.

## 0. Prepare a disposable Linux VM

R2 requires G01 and G02 acceptance. Use a separate VM from R1, not Docker Desktop Kubernetes. The reference is one Linux server with embedded containerd, Flannel VXLAN and single-server SQLite. Docker Engine is not required on this VM. macOS hosts may run a compatible Linux VM, but native macOS workers are not K3s nodes. Kubernetes schedules containers, whereas the application dispatcher will later schedule authenticated AI jobs.

Provision a reviewed supported Linux image for amd64 or arm64. Check the [K3s requirements](https://docs.k3s.io/installation/requirements) against the exact release and target host. Allocate sufficient CPU, memory and disk for the OS, bundled images, control plane and bounded workload with measured headroom. Document resource assignments and VM snapshot/recovery path. Do not invent a minimum based on this unexecuted lab.

From the VM console:

```sh
uname -srm
cat /etc/os-release
lscpu
free -h
df -h /
findmnt /sys/fs/cgroup
ip -br addr
ip -4 route
ip -6 route
sudo ss -lntup
```

Check supported kernel and cgroup configuration, required networking modules, existing services, storage capacity and both address families. Compare every local, household, VPN and VM range with the existing pod CIDR 10.244.0.0/16 and service CIDR 10.245.0.0/16. If they overlap, stop for a reviewed config revision. Verify the G01 network contract and G04-assigned N03 cluster-path scope in [network acceptance](../../validation/network-acceptance.md). Keep control-plane and VXLAN traffic local to approved interfaces and cluster members. No WAN forwarding, remote node join, broad firewall disable or new service exposure. Take a clean VM snapshot and verify independent console access before privileged changes.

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

Set STAGE to the private verified directory from section 1. Derive the binary and archive names for the VM's actual architecture from the committed lock. Repeat verification after transfer; do not rely on copied checksum output.

```sh
case "$(uname -m)" in
  x86_64) BINARY=k3s; ARCHIVE=k3s-airgap-images-amd64.tar ;;
  aarch64) BINARY=k3s-arm64; ARCHIVE=k3s-airgap-images-arm64.tar ;;
  *) echo 'unsupported architecture' >&2; exit 1 ;;
esac
(
  set -eu
  : "${STAGE:?set verified private directory}"
  python3 - "$BINARY" "$ARCHIVE" <<'PY' > "$STAGE/verify.sha256"
import json, sys
with open("versions.lock.json", encoding="utf-8") as f:
    lock = json.load(f)
assets = {a["name"]: a["sha256"] for v in lock["platforms"].values() for a in v.values()}
for name in sys.argv[1:]:
    print(assets[name], name, sep="  ")
PY
  cd "$STAGE"
  sha256sum -c verify.sha256
)
```

Continue only after both checks pass. Verify that no prior binary, configuration, data directory, running K3s process or conflicting service exists. Never overwrite an existing installation.

Only on the authorized disposable VM, transfer the verified assets and config. Set STAGE to the verified directory and BINARY/ARCHIVE to the matching names in the lock. Recheck both SHA-256 values after transfer against the lock. Stop if /etc/rancher/k3s or /var/lib/rancher/k3s already contains state. Do not replace an existing installation. No remote install script or unreviewed installer is required for this foreground test.

```sh
test -n "${STAGE:?set verified staging directory}"
test -n "${BINARY:?set matching binary name}"
test -n "${ARCHIVE:?set matching image archive name}"
sudo test ! -e /usr/local/bin/k3s-dai-lab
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

In a second console on that VM, using the explicit protected kubeconfig, define the helper below and check readiness. Verify the endpoint and actual server version privately. Keep the administrator credential on the VM.

```sh
labkubectl() {
  sudo /usr/local/bin/k3s-dai-lab kubectl --kubeconfig /etc/rancher/k3s/k3s.yaml "$@"
}
sudo stat -c '%a %U' /etc/rancher/k3s/k3s.yaml
labkubectl version
labkubectl get nodes -o wide
labkubectl get pods -A
labkubectl get svc -A
labkubectl get --raw='/readyz'
sudo ss -lntup
sudo /usr/local/bin/k3s-dai-lab ctr images list
```

Do not expose API, node or datastore ports externally. Verify kubeconfig mode 0600, effective listeners, no unexpected ingress/load balancer, CoreDNS readiness and network policy controller. No service daemon or reboot persistence is claimed.

Use a predeclared startup deadline and record actual readiness, version, service types, image store, listener bindings, owner/mode, and G04 network-path evidence. Expect one Ready node and healthy expected system pods, no unexpected externally exposed service. Stop on missing images, API/version mismatch, unexpected listener or unsupported configuration. Do not print the kubeconfig or server token.

## 3. Apply restricted namespace and policy

Run server dry-run for the Namespace first, then apply it. Namespace must exist before namespaced dry-run. Check the actual CoreDNS pod labels and namespace before applying DNS policy; stop if different.

```sh
labkubectl apply --dry-run=server -f namespace.json
labkubectl apply -f namespace.json
labkubectl -n kube-system get pods --show-labels
labkubectl apply --dry-run=server -f default-deny.json -f allow-dns.json
labkubectl apply -f default-deny.json -f allow-dns.json
```

The only workload network exception is cluster DNS, with both TCP/UDP 53 and combined namespace/pod selectors. DNS can still be an exfiltration path; use synthetic data only and restrict resolver upstream behavior in Chapter 4. NetworkPolicy enforcement is not established by API acceptance. Test actual positive and negative paths with controlled fixtures before any workload integration.

Verify the namespace labels and policy objects after application:

```sh
labkubectl get namespace dai-lab --show-labels
labkubectl -n dai-lab get networkpolicy
labkubectl -n kube-system get svc kube-dns
labkubectl -n kube-system get pods -l k8s-app=kube-dns --show-labels
```

Check the actual DNS endpoint and namespace selector. Policy rules are additive, and API acceptance is not proof of enforcement. Do not run real data in this namespace.

## 4. Run synthetic fixture only after image approval

The job template is deliberately non-deployable until a compatible OCI digest is selected, reviewed, imported and confirmed present in the node runtime. Use a shell-capable image that supports nonroot operation with a read-only root filesystem. No floating tag, public image pull or automatic download. To complete K06–K10 with a single approved workload image, select a compatible nonroot image that also contains Python 3 standard-library networking support and a shell. This is a temporary validation capability of the existing image choice, not a new service. If the approved image cannot supply those tools, the relevant tests remain BLOCKED pending review; do not download utilities into a running pod. The operator must supply APPROVED_IMAGE as the full registry/repository@sha256:<64 hex> identity and import that exact image using the reviewed offline process. Record its manifest digest and architecture, license and scan evidence. Use the official [offline image import procedure](https://docs.k3s.io/add-ons/import-images) with an approved archive that preserves the exact digest reference. Stage it in the private K3s image directory or use the verified release-specific import command. Inspect the actual store with `sudo /usr/local/bin/k3s-dai-lab ctr images list` and confirm the exact reference is visible to the CRI runtime with `sudo /usr/local/bin/k3s-dai-lab crictl inspecti "$APPROVED_IMAGE"`. Stop if the archive changes the image identity or only a mutable tag is available. Record actual manifest and config IDs separately. No image selected by this guide.

```sh
: "${APPROVED_IMAGE:?approved digest required}"
umask 077
FIXTURE_DIR=$(mktemp -d)
export FIXTURE_DIR APPROVED_IMAGE
python3 - "$APPROVED_IMAGE" <<'PY' > "$FIXTURE_DIR/job.json"
import json, re, sys
image = sys.argv[1]
if not re.fullmatch(r"[^\s@]+@sha256:[0-9a-f]{64}", image):
    raise SystemExit("immutable image digest required")
with open("job.template.json", encoding="utf-8") as f:
    job = json.load(f)
job["spec"]["template"]["spec"]["containers"][0]["image"] = image
print(json.dumps(job))
PY
labkubectl apply --dry-run=server -f "$FIXTURE_DIR/job.json"
labkubectl apply -f "$FIXTURE_DIR/job.json"
labkubectl -n dai-lab wait --for=condition=complete job/arithmetic-fixture --timeout=120s
labkubectl -n dai-lab logs job/arithmetic-fixture
labkubectl -n dai-lab get pods -l job-name=arithmetic-fixture -o json
```

Expected output: fixture=42. A failed or timed-out job is a failed/blocked acceptance case, not a reason to weaken security. This fixture is not AI performance evidence.

Review the actual pod status, imageID, container exit code, security context and absence of a service-account token mount. Job completion must be observed within the declared bound. Do not resubmit the same immutable Job to manufacture a second result; use an explicitly named fresh reviewed fixture or clean snapshot for a separate run.

## 5. Exercise admission, DNS and scheduling

The following operator exercises derive temporary objects from the already approved Job template in FIXTURE_DIR. Run only on the authorized isolated single-server VM. No new image, workload stack or persistent service is introduced. All generated objects are synthetic and disposable. Record actual outputs and exits under K06–K10. Do not change the committed namespace security or default-deny policies.

Generate a conforming Pod and a deliberately invalid Pod for server-side dry-run only, plus a bounded impossible resource request. Set NODE_CPU_M to the observed node allocatable CPU rounded up to integer millicores (for example, 4000 for 4 CPUs); verify the value from actual node status. The impossible request is NODE_CPU_M + 1000m, with an equal limit. No actual memory or CPU allocation is expected.

```sh
labkubectl get nodes -o custom-columns=NAME:.metadata.name,ALLOCATABLE_CPU:.status.allocatable.cpu
: "${NODE_CPU_M:?set verified allocatable CPU in millicores}"
python3 - "$NODE_CPU_M" <<'PY'
import copy, json, os, pathlib, sys
d = pathlib.Path(os.environ["FIXTURE_DIR"])
job = json.loads((d / "job.json").read_text())
cpu = int(sys.argv[1])
if not 1 <= cpu <= 1000000:
    raise SystemExit("verify CPU millicores")
def pod(name):
    return {"apiVersion": "v1", "kind": "Pod",
            "metadata": {"name": name, "namespace": "dai-lab"},
            "spec": copy.deepcopy(job["spec"]["template"]["spec"])}
good = pod("admission-positive")
bad = pod("admission-negative")
bad["spec"]["containers"][0]["securityContext"]["privileged"] = True
pending = pod("resource-fit-probe")
pending["spec"]["activeDeadlineSeconds"] = 120
for field in ("requests", "limits"):
    pending["spec"]["containers"][0]["resources"][field]["cpu"] = f"{cpu+1000}m"
for name, obj in (("positive", good), ("negative", bad), ("pending", pending)):
    (d / f"{name}.json").write_text(json.dumps(obj))
PY
labkubectl create --dry-run=server -f "$FIXTURE_DIR/positive.json"
labkubectl create --dry-run=server -f "$FIXTURE_DIR/negative.json"
```

K06: the positive Pod must be admitted in dry-run and the negative Pod rejected specifically by Restricted Pod Security. Never submit the negative manifest without dry-run. A generic API outage, invalid image syntax or client error is not a successful negative admission test.

K10: create the bounded resource-fit probe only after inspecting the generated spec and confirming a single node, the exact allocatable quantity and no autoscaler. Observe Pending and a FailedScheduling event that identifies insufficient CPU, not an unrelated scheduling or image failure. Do not wait indefinitely.

```sh
labkubectl create -f "$FIXTURE_DIR/pending.json"
labkubectl -n dai-lab get pod resource-fit-probe
labkubectl -n dai-lab describe pod resource-fit-probe
```

After retaining the evidence and explicitly approving removal of this newly created disposable fixture only, remove it by exact manifest: `labkubectl delete -f "$FIXTURE_DIR/pending.json" --wait=true`. Never delete unrelated pods or namespace contents. Stop if it unexpectedly schedules.

For K07 and K08, follow the [controlled network exercise](../../validation/cluster-acceptance.md#controlled-network-exercise) using the same approved image and exact release. Do not add an unreviewed diagnostic container or bypass admission. Test actual allowed DNS and denied TCP paths with a known reachable positive control, not ping alone. Both DNS transports must be checked.

## 6. Acceptance and recovery

Follow [cluster acceptance](../../validation/cluster-acceptance.md). For K11, stop further submissions, retain sanitized readiness and object evidence, and terminate the foreground server with the console interrupt. Confirm the process and listeners have stopped; do not invoke a global kill-all script. Restart the same verified binary/config on the same isolated VM, check API, node, namespace, policies and arithmetic Job result, record downtime and repeat relevant DNS/deny checks. Do not overwrite the data directory. For K12, after separate approval restore the clean disposable VM snapshot or perform a clean rebuild in a separate authorized VM. Record snapshot/rebuild identity, elapsed time, config and artifact hashes, expected baseline state and repeated K01–K10 observations. A clean rebuild is not an application backup restore. Retain logs outside the restored VM before rollback. No persistent app volumes, HA or production recovery are established. Do not run broad uninstall/iptables reset commands against existing hosts. Exact release boot, image import, resource constraints, DNS, policy, negative admission, restart and recovery remain untested.

## Visual checkpoints

Use the [illustrated setup walkthrough](../../walkthrough/README.md#c-k3s-linux-reference-path) and capture IDs CAP-08–12. The optional Docker Desktop Kubernetes UI is a separate development profile, not the pinned K3s procedure.

[GUIDE-05 static evidence and limitations](../../validation/guide-05-k3s-readiness.md).
