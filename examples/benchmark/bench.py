"""Bounded same-host socketpair echo benchmark; not a network or AI benchmark."""
import hashlib
import json
import math
import platform
import random
import socket
import statistics
import threading
import time
from pathlib import Path

SIZES = (64, 4096, 1048576)
REPEATS = 3
WARMUP = 8
SAMPLES = 32


def receive(sock, size):
    data = bytearray()
    while len(data) < size:
        part = sock.recv(size - len(data))
        if not part:
            raise EOFError('incomplete echo')
        data.extend(part)
    return data


def nearest_rank(values, q):
    return sorted(values)[math.ceil(q * len(values)) - 1]


def trial(size):
    payload = b'\xa5' * size
    left, right = socket.socketpair()
    errors = []
    for sock in (left, right):
        sock.settimeout(5)

    def echo():
        try:
            for _ in range(WARMUP + SAMPLES):
                right.sendall(receive(right, size))
        except Exception as exc:
            errors.append(type(exc).__name__)
        finally:
            right.close()

    worker = threading.Thread(target=echo, daemon=True)
    worker.start()
    timings = []
    try:
        for i in range(WARMUP + SAMPLES):
            start = time.perf_counter_ns()
            left.sendall(payload)
            answer = receive(left, size)
            elapsed = time.perf_counter_ns() - start
            if answer != payload or elapsed <= 0:
                raise RuntimeError('invalid echo or clock')
            if i >= WARMUP:
                timings.append(elapsed)
    finally:
        left.close()
        worker.join(6)
    if worker.is_alive() or errors or len(timings) != SAMPLES:
        raise RuntimeError('failed trial: ' + str(errors))
    return {'bytes': size, 'ns': timings}


def main():
    assert nearest_rank([1, 2, 3, 4], .95) == 4
    assert nearest_rank([1, 2, 3, 4], .5) == 2
    order = list(SIZES) * REPEATS
    random.Random(42).shuffle(order)
    rows = [trial(size) for size in order]
    summary = []
    for size in SIZES:
        trials = [r['ns'] for r in rows if r['bytes'] == size]
        summary.append({'bytes': size, 'trials': len(trials),
                        'p50_us_median': statistics.median(nearest_rank(x, .5) for x in trials)/1000,
                        'p95_us_median': statistics.median(nearest_rank(x, .95) for x in trials)/1000,
                        'echo_mib_s_median': statistics.median(size*len(x)/sum(x)*1e9/2**20 for x in trials)})
    print(json.dumps({'python': platform.python_version(), 'os': platform.system(),
                      'architecture': platform.machine(), 'source_sha256': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
                      'warmup': WARMUP, 'samples_per_trial': SAMPLES, 'seed': 42,
                      'scope': 'single process, two threads, socketpair, no external network',
                      'trials': rows, 'summary': summary}, separators=(',', ':')))


if __name__ == '__main__':
    main()
