window.BENCHMARK_DATA = {
  "lastUpdate": 1798473002303,
  "repoUrl": "https://github.com/mjrusso/slap",
  "entries": {
    "slap_slatedb (lower is better)": [
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "589be1fcc1f71e1f63b19699030aa1b14a05d88c",
          "message": "chore(repo): link the benchmark charts and describe the new triggers",
          "timestamp": "2026-10-07T08:06:35-04:00",
          "tree_id": "e3c80da79a13973baef8edd005870ebbb3ad2d50",
          "url": "https://github.com/mjrusso/slap/commit/589be1fcc1f71e1f63b19699030aa1b14a05d88c"
        },
        "date": 1791376928814,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.11,
            "unit": "us",
            "extra": "p99 0.16 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 17.44,
            "unit": "us",
            "extra": "p99 33.32 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 22.51,
            "unit": "us",
            "extra": "p99 38.65 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 25.19,
            "unit": "us",
            "extra": "p99 46.91 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 229.04,
            "unit": "us",
            "extra": "p99 647.96 us, 18755 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6985.74,
            "unit": "us",
            "extra": "p99 7839.24 us, 708 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 21.55,
            "unit": "us",
            "extra": "p99 39.13 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 21.21,
            "unit": "us",
            "extra": "p99 276.9 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 27.3,
            "unit": "us",
            "extra": "p99 39.99 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 23.23,
            "unit": "us",
            "extra": "p99 212.26 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 16.86,
            "unit": "us",
            "extra": "p99 30.63 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 27.72,
            "unit": "us",
            "extra": "p99 50.92 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 101.8,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.5,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.8,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2368,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3242,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 34,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 77.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 78.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64393,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85674,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 65,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 85,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 152.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 204.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 168.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 718.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 275.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 34.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1005.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1248.2,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 60.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 124.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1055.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 542.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 48.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 314.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 584.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 575.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2432.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 67.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 145.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 953.6,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "03281318f4bbc491e02108bab4158a48174ab4be",
          "message": "ci: test running slap.server via Mix.install",
          "timestamp": "2026-10-07T21:55:31-04:00",
          "tree_id": "8fb92ca885eab21e75bf5348fe5b62feeb1246b9",
          "url": "https://github.com/mjrusso/slap/commit/03281318f4bbc491e02108bab4158a48174ab4be"
        },
        "date": 1791424967688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.21 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 33.09,
            "unit": "us",
            "extra": "p99 51.92 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 35.78,
            "unit": "us",
            "extra": "p99 63.6 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 37.27,
            "unit": "us",
            "extra": "p99 66.26 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 229.28,
            "unit": "us",
            "extra": "p99 688.52 us, 18673 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6986.81,
            "unit": "us",
            "extra": "p99 8143.78 us, 708 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 32.68,
            "unit": "us",
            "extra": "p99 54.16 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 38.3,
            "unit": "us",
            "extra": "p99 94.53 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 34.57,
            "unit": "us",
            "extra": "p99 54.31 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 36.84,
            "unit": "us",
            "extra": "p99 507.8 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 31.45,
            "unit": "us",
            "extra": "p99 49.59 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 37.75,
            "unit": "us",
            "extra": "p99 44.52 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.9,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2434,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3345,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 97,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 132,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 101.6,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64887,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87080,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 68,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 110,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 93.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 162,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 716.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 302,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 16.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 34.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 959.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1353.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 64.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 136.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 991.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 45.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 38.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 557.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 50.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 309.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 615.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 58.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 563.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2440.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 72.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 155.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 884.8,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "ebb5692be526532a00c728d08bb1ab201c2ce047",
          "message": "chore(repo): prepare slap_slatedb 0.2.0",
          "timestamp": "2026-10-08T22:15:38-04:00",
          "tree_id": "fec69e28e0c17e00380f60d264426046182a8379",
          "url": "https://github.com/mjrusso/slap/commit/ebb5692be526532a00c728d08bb1ab201c2ce047"
        },
        "date": 1791512838139,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.19 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 36.56,
            "unit": "us",
            "extra": "p99 65.45 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 33.77,
            "unit": "us",
            "extra": "p99 72.09 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 69.68,
            "unit": "us",
            "extra": "p99 80.48 us, 74800 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 257.98,
            "unit": "us",
            "extra": "p99 774.83 us, 16509 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6050.2,
            "unit": "us",
            "extra": "p99 8638.52 us, 801 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 36.99,
            "unit": "us",
            "extra": "p99 42.32 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 31.93,
            "unit": "us",
            "extra": "p99 811.91 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 33.01,
            "unit": "us",
            "extra": "p99 54.19 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 32.01,
            "unit": "us",
            "extra": "p99 1016.19 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 37.84,
            "unit": "us",
            "extra": "p99 47.1 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 43.84,
            "unit": "us",
            "extra": "p99 66.07 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 54.1,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 104.1,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2506,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3403,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 106,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 131,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 32.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 34,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.4,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65051,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87602,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 73,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 131,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 86.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 140.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 179.8,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.6,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 716.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 304.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.8,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 32.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 988,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1328.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 65.2,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 136.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 980,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 30.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 39.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 45.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 549.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 308.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 607.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 567.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2448,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 72,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 158.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 894.3,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "87c583e5cfbf457276f3ca84f5f6e3c183ae3ce6",
          "message": "chore(slap_slatedb): add NIF checksums for 0.2.0",
          "timestamp": "2026-10-08T22:30:53-04:00",
          "tree_id": "5554f1149afc59b6717b12571fe5295da5f8001a",
          "url": "https://github.com/mjrusso/slap/commit/87c583e5cfbf457276f3ca84f5f6e3c183ae3ce6"
        },
        "date": 1791513480919,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.14,
            "unit": "us",
            "extra": "p99 0.23 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 22.49,
            "unit": "us",
            "extra": "p99 44.47 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 28.18,
            "unit": "us",
            "extra": "p99 48.21 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 29.91,
            "unit": "us",
            "extra": "p99 55.49 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 221.71,
            "unit": "us",
            "extra": "p99 1038.49 us, 18112 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 7093.63,
            "unit": "us",
            "extra": "p99 8740.36 us, 687 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 31.19,
            "unit": "us",
            "extra": "p99 48.06 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 17.87,
            "unit": "us",
            "extra": "p99 344.79 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 33.07,
            "unit": "us",
            "extra": "p99 46.2 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 22.78,
            "unit": "us",
            "extra": "p99 1928.54 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 22.18,
            "unit": "us",
            "extra": "p99 48.11 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 30.63,
            "unit": "us",
            "extra": "p99 52.29 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.8,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2664,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3497,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 55,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 96,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 14.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 17.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65078,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87063,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 111,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 104.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 132.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 17.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 718.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 239.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 13.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 28.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1159.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1092.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 53.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1176.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 39.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 45.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 533.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 307.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 572.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 53.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 586.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2269,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 56.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 122.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1139.2,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "a1987e027bbf1610427dc5610971fd5f8f35c292",
          "message": "docs(slap_slatedb): install 0.2.0 in the README",
          "timestamp": "2026-10-08T22:35:07-04:00",
          "tree_id": "ee8a9e2b9c351be2b7c3e89c328b4c25193a332b",
          "url": "https://github.com/mjrusso/slap/commit/a1987e027bbf1610427dc5610971fd5f8f35c292"
        },
        "date": 1791513837733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.23 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 32.15,
            "unit": "us",
            "extra": "p99 46.39 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 33.64,
            "unit": "us",
            "extra": "p99 60.7 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 35.06,
            "unit": "us",
            "extra": "p99 58.69 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 239.47,
            "unit": "us",
            "extra": "p99 733.4 us, 18653 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5940.59,
            "unit": "us",
            "extra": "p99 6197.2 us, 842 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 37.21,
            "unit": "us",
            "extra": "p99 42.72 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 29.41,
            "unit": "us",
            "extra": "p99 546.02 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 34.42,
            "unit": "us",
            "extra": "p99 50.87 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 32.48,
            "unit": "us",
            "extra": "p99 692.18 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 34.56,
            "unit": "us",
            "extra": "p99 47.14 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 39.29,
            "unit": "us",
            "extra": "p99 58.87 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 101.8,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 102.9,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2331,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3127,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 67,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 92,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 95.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 96.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.4,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 63927,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85295,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 66,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 88,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 80.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 144.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 175.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 18,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 716.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 284.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 33.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 996.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1305.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 64,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 134.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 999.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 25,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 41,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 541.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 311.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 585.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 573.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2437,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 69.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 152.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 922.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "9bd02e24a00c6a538c8eedc7d64261f2d2f30158",
          "message": "chore(repo): prepare 0.2.0 of the remaining packages",
          "timestamp": "2026-10-09T02:48:08Z",
          "url": "https://github.com/mjrusso/slap/commit/9bd02e24a00c6a538c8eedc7d64261f2d2f30158"
        },
        "date": 1791816236936,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.14 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 17.3,
            "unit": "us",
            "extra": "p99 30.39 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 19.39,
            "unit": "us",
            "extra": "p99 37.03 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 20.11,
            "unit": "us",
            "extra": "p99 38.31 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 162.52,
            "unit": "us",
            "extra": "p99 468.65 us, 25325 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5984.64,
            "unit": "us",
            "extra": "p99 7776.44 us, 820 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 14.33,
            "unit": "us",
            "extra": "p99 26.99 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 16.91,
            "unit": "us",
            "extra": "p99 321.14 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 14.46,
            "unit": "us",
            "extra": "p99 31.05 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 17.99,
            "unit": "us",
            "extra": "p99 631.73 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 14.81,
            "unit": "us",
            "extra": "p99 28.37 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 22.22,
            "unit": "us",
            "extra": "p99 50.6 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.4,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.7,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1915,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 2578,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 34,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 62,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 2.9,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64421,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85809,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 41,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 79,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 84,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 10.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 101.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 121.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 23.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 708.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 220.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 102.8,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1031.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1299.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 50.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 109,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1220.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 126.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 27.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 86.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 42,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 524.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 106,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 277.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 653.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 109.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 551,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2218.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 58.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 198.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 949.4,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "0a0c2db7de8391c229334113b555d8e4446e29ab",
          "message": "docs(repo): clarify package selection in README preamble",
          "timestamp": "2026-10-16T09:40:16-04:00",
          "tree_id": "df8abf8992b14311ce94f14c0cd45dc7483ee1f8",
          "url": "https://github.com/mjrusso/slap/commit/0a0c2db7de8391c229334113b555d8e4446e29ab"
        },
        "date": 1792158758274,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.28 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 32.57,
            "unit": "us",
            "extra": "p99 49.9 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 36.33,
            "unit": "us",
            "extra": "p99 64.89 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 37.1,
            "unit": "us",
            "extra": "p99 71.58 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 222.06,
            "unit": "us",
            "extra": "p99 730.73 us, 19459 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6020.79,
            "unit": "us",
            "extra": "p99 7300.15 us, 818 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 32.07,
            "unit": "us",
            "extra": "p99 47.6 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 31.29,
            "unit": "us",
            "extra": "p99 75.94 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 32.62,
            "unit": "us",
            "extra": "p99 48.85 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 29.04,
            "unit": "us",
            "extra": "p99 596.0 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 32.64,
            "unit": "us",
            "extra": "p99 51.19 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 36.86,
            "unit": "us",
            "extra": "p99 58.39 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.6,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.2,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2392,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3212,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 66,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 89,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 95.5,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 96.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64155,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85916,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 65,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 117,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 83.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 159.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 719,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 285.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 33.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 999.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1300.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 63.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 133.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1009.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 552.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 311.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 591.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 54.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 574.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2424.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 69.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 151.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 931,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "fd80305cbb966f1500b805f1481a8295e42f4971",
          "message": "ci: check README library examples in slap workflow",
          "timestamp": "2026-10-16T18:24:06-04:00",
          "tree_id": "30f09a1defc05b8c8fb6a655d9678c3499985fa4",
          "url": "https://github.com/mjrusso/slap/commit/fd80305cbb966f1500b805f1481a8295e42f4971"
        },
        "date": 1792189785084,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.14 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 9.22,
            "unit": "us",
            "extra": "p99 20.9 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 15.52,
            "unit": "us",
            "extra": "p99 28.47 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 15,
            "unit": "us",
            "extra": "p99 48.58 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 132.6,
            "unit": "us",
            "extra": "p99 347.67 us, 31031 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5043.25,
            "unit": "us",
            "extra": "p99 8920.5 us, 944 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 8.07,
            "unit": "us",
            "extra": "p99 24.86 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 12.52,
            "unit": "us",
            "extra": "p99 765.27 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 8.81,
            "unit": "us",
            "extra": "p99 21.11 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 13.17,
            "unit": "us",
            "extra": "p99 323.32 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 9.57,
            "unit": "us",
            "extra": "p99 18.75 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 18.71,
            "unit": "us",
            "extra": "p99 34.65 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.1,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1629,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 2182,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 28,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 53.6,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 54.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 72.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 121.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 63183,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 84161,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 29,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 140.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.5,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 107.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 13.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 719.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 200.7,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 16.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1438.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 799.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 44.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 93.2,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1423.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 41.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 514.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 46.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 328.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 544.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 48.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 639.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2137.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 44.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 94.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1435.6,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "1be4987eccbe8a32cea68f4986838c076a13b14e",
          "message": "chore(repo): prepare seven packages for 0.3.0",
          "timestamp": "2026-10-16T23:14:51Z",
          "url": "https://github.com/mjrusso/slap/commit/1be4987eccbe8a32cea68f4986838c076a13b14e"
        },
        "date": 1792412924216,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.18 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 32.52,
            "unit": "us",
            "extra": "p99 46.23 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 34.42,
            "unit": "us",
            "extra": "p99 62.94 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 42.72,
            "unit": "us",
            "extra": "p99 75.7 us, 98001 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 240.43,
            "unit": "us",
            "extra": "p99 675.01 us, 18430 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6155.36,
            "unit": "us",
            "extra": "p99 8482.13 us, 790 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 32.63,
            "unit": "us",
            "extra": "p99 48.44 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 28.8,
            "unit": "us",
            "extra": "p99 97.95 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 34.68,
            "unit": "us",
            "extra": "p99 49.16 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 28.79,
            "unit": "us",
            "extra": "p99 276.26 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 33.73,
            "unit": "us",
            "extra": "p99 47.97 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 32.77,
            "unit": "us",
            "extra": "p99 59.25 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.7,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.6,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2407,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3189,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 66,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 92,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 92.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 95.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 125.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65413,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87410,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 67,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 101,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 83.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 140.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 172.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 17.6,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 714.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 303.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 16.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 34.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 951.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1352.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 64.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 139.2,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 991.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 30.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 39,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 25.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 541.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 51.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 304,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 606.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 28.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 58.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 554.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2466.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 72.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 155.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 879.6,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "444a36f11ba3bdbdbd7fb99a1a1780703cdfd442",
          "message": "chore(slap): prepare 0.4.0 release",
          "timestamp": "2026-10-21T01:54:18Z",
          "url": "https://github.com/mjrusso/slap/commit/444a36f11ba3bdbdbd7fb99a1a1780703cdfd442"
        },
        "date": 1793017789801,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.14,
            "unit": "us",
            "extra": "p99 0.18 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 22.56,
            "unit": "us",
            "extra": "p99 36.73 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 24.54,
            "unit": "us",
            "extra": "p99 41.81 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 25.84,
            "unit": "us",
            "extra": "p99 48.59 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 216.87,
            "unit": "us",
            "extra": "p99 684.65 us, 19457 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 7960.67,
            "unit": "us",
            "extra": "p99 10478.72 us, 618 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 22.18,
            "unit": "us",
            "extra": "p99 38.63 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 22.22,
            "unit": "us",
            "extra": "p99 85.95 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 20.9,
            "unit": "us",
            "extra": "p99 37.7 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 28.32,
            "unit": "us",
            "extra": "p99 325.07 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 24.99,
            "unit": "us",
            "extra": "p99 38.56 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 28.73,
            "unit": "us",
            "extra": "p99 53.58 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 54,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 104.1,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2464,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3277,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 44,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 88,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 86.4,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 87.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65487,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87534,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 50,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 124,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 101.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 138,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 8.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 163.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 89.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 144.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 18.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 715.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 275.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 33.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1019.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1281.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 61.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 139.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1010.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 573,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 52,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 308.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 578.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 568.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2387.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 67.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 150.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 960.8,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "51e11ee8dbb714798a66eddfcea28ca1c4f65870",
          "message": "docs(slap_inspect): improve README",
          "timestamp": "2026-11-01T23:11:10-05:00",
          "tree_id": "e3742e615c4f1a83f54afae5ca7d8ace2932be4a",
          "url": "https://github.com/mjrusso/slap/commit/51e11ee8dbb714798a66eddfcea28ca1c4f65870"
        },
        "date": 1793594065974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.13,
            "unit": "us",
            "extra": "p99 0.17 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 38.87,
            "unit": "us",
            "extra": "p99 62.66 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 42.13,
            "unit": "us",
            "extra": "p99 75.24 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 49.53,
            "unit": "us",
            "extra": "p99 83.15 us, 95712 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 229.81,
            "unit": "us",
            "extra": "p99 748.45 us, 19026 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5466.31,
            "unit": "us",
            "extra": "p99 6194.99 us, 910 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 33.5,
            "unit": "us",
            "extra": "p99 55.94 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 32.03,
            "unit": "us",
            "extra": "p99 113.0 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 28.58,
            "unit": "us",
            "extra": "p99 50.06 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 46.33,
            "unit": "us",
            "extra": "p99 129.05 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 27.06,
            "unit": "us",
            "extra": "p99 49.21 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 38.72,
            "unit": "us",
            "extra": "p99 68.33 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.5,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.2,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2265,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3105,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 71,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 177,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 90.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 93.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64561,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86083,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 59,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 100,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 80.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 144.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 149,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 717.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 273.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 14.8,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 31.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1043.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1261.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 60.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 127.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1051.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 41.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 542.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 47.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 312.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 605.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 574.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2373.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 66.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 146.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 971.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "d7ed350f04f1b1e8e4bd929289d6a6510a74035a",
          "message": "chore(slap): prepare 0.5.0 release",
          "timestamp": "2026-11-02T09:48:24-05:00",
          "tree_id": "ab9740190cf9e69ca187e78f89ee6212a26d903d",
          "url": "https://github.com/mjrusso/slap/commit/d7ed350f04f1b1e8e4bd929289d6a6510a74035a"
        },
        "date": 1793631294037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.22 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 33.33,
            "unit": "us",
            "extra": "p99 56.46 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 30.68,
            "unit": "us",
            "extra": "p99 65.41 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 38.31,
            "unit": "us",
            "extra": "p99 63.5 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 238.53,
            "unit": "us",
            "extra": "p99 774.51 us, 17845 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6457.84,
            "unit": "us",
            "extra": "p99 8541.63 us, 757 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 34.44,
            "unit": "us",
            "extra": "p99 57.53 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 29.08,
            "unit": "us",
            "extra": "p99 437.53 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 36.97,
            "unit": "us",
            "extra": "p99 61.32 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 45.02,
            "unit": "us",
            "extra": "p99 269.06 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 33.7,
            "unit": "us",
            "extra": "p99 57.07 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 44.41,
            "unit": "us",
            "extra": "p99 69.82 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.6,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2279,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3333,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 79,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 121,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 86.3,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 86.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64493,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86095,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 60,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 96,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 138.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 165.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 150.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 18.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 714,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 291.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 33.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1002.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1336.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 64.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 136.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 994.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 30.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 39.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 25.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 558.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 50.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 307,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 587.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 569.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2443,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 68.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 152.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 942.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "1398f48dd2df1f85148fd311da4192616acddb2e",
          "message": "docs(slap_cluster): link the probe child id to its source",
          "timestamp": "2026-11-02T15:01:25Z",
          "url": "https://github.com/mjrusso/slap/commit/1398f48dd2df1f85148fd311da4192616acddb2e"
        },
        "date": 1793631848579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.14,
            "unit": "us",
            "extra": "p99 0.24 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 26.51,
            "unit": "us",
            "extra": "p99 52.18 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 30.13,
            "unit": "us",
            "extra": "p99 53.96 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 35.29,
            "unit": "us",
            "extra": "p99 61.27 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 225.47,
            "unit": "us",
            "extra": "p99 1007.54 us, 17672 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 7512.98,
            "unit": "us",
            "extra": "p99 8567.48 us, 667 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 18.12,
            "unit": "us",
            "extra": "p99 62.91 us, 1000 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 41.36,
            "unit": "us",
            "extra": "p99 65.81 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 42.79,
            "unit": "us",
            "extra": "p99 70.73 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 25.79,
            "unit": "us",
            "extra": "p99 221.47 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 33.13,
            "unit": "us",
            "extra": "p99 63.28 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 31.82,
            "unit": "us",
            "extra": "p99 62.15 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 54,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 104,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2859,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3898,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 56,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 112,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 30.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65997,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 88345,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 52,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 117,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 92.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 138.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 134,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 720.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 242.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 13.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 27.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1171.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1080.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 55,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 116.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1163.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 557.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 309.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 573.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 577.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2296.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 57.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 122.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1112.3,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "1398f48dd2df1f85148fd311da4192616acddb2e",
          "message": "docs(slap_cluster): link the probe child id to its source",
          "timestamp": "2026-11-02T10:01:25-05:00",
          "tree_id": "8f20b9539923e24fe0c85dbb463419e071c2e598",
          "url": "https://github.com/mjrusso/slap/commit/1398f48dd2df1f85148fd311da4192616acddb2e"
        },
        "date": 1793632191196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.12,
            "unit": "us",
            "extra": "p99 0.16 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 33.75,
            "unit": "us",
            "extra": "p99 57.3 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 31.33,
            "unit": "us",
            "extra": "p99 64.15 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 39.3,
            "unit": "us",
            "extra": "p99 63.31 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 225.16,
            "unit": "us",
            "extra": "p99 772.14 us, 18916 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6774.76,
            "unit": "us",
            "extra": "p99 9597.87 us, 693 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 33.59,
            "unit": "us",
            "extra": "p99 58.9 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 29.42,
            "unit": "us",
            "extra": "p99 115.4 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 34.45,
            "unit": "us",
            "extra": "p99 59.18 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 46.1,
            "unit": "us",
            "extra": "p99 400.29 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 28.16,
            "unit": "us",
            "extra": "p99 54.13 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 27.38,
            "unit": "us",
            "extra": "p99 57.81 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.5,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.3,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2293,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3276,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 62,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 97,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 69,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 71.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64786,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86712,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 67,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 112,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 96.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 152.2,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 719.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 272.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 33,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1002.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1291.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 62,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 129.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1028.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 35.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 37.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 560.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 50.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 308.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 605.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 56.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 569.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2438,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 69.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 155.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 930.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "847c12ff5ca5d5ee69c52040057b140ebe7a3e94",
          "message": "chore(slap_slatedb): add NIF checksums for 0.3.0",
          "timestamp": "2026-11-02T10:05:51-05:00",
          "tree_id": "d4676f660bc515d3de7427c34cb8f0b0d93bba1a",
          "url": "https://github.com/mjrusso/slap/commit/847c12ff5ca5d5ee69c52040057b140ebe7a3e94"
        },
        "date": 1793632514203,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.12 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 13.86,
            "unit": "us",
            "extra": "p99 27.05 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 13.12,
            "unit": "us",
            "extra": "p99 25.76 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 16.8,
            "unit": "us",
            "extra": "p99 27.3 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 128.96,
            "unit": "us",
            "extra": "p99 438.61 us, 30509 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5139.28,
            "unit": "us",
            "extra": "p99 9033.83 us, 904 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 13.02,
            "unit": "us",
            "extra": "p99 20.6 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 11.34,
            "unit": "us",
            "extra": "p99 52.2 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 12.94,
            "unit": "us",
            "extra": "p99 21.52 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 13.29,
            "unit": "us",
            "extra": "p99 7612.18 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 12.9,
            "unit": "us",
            "extra": "p99 20.79 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 14,
            "unit": "us",
            "extra": "p99 24.53 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 52.9,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 102.7,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1610,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 5028,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 24,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 43,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 47.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 50.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 104.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64775,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86793,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 24,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 50,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 74.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 163.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 97.2,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 15.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 720.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 174.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1384.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 870.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 42.2,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 88.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1504.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 28.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 42.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 33.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 43.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 42.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 104.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 547.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 48.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 316.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 584.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 48.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 634,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2111.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 44.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 95.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1428.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "fd2d1562b515e5831fa5378a2e958fade8d59a05",
          "message": "docs(repo): make README's slap link consistent with other packages",
          "timestamp": "2026-11-04T08:20:34-05:00",
          "tree_id": "baa8b07052229dcda7f1e42cf31e9aa40b331323",
          "url": "https://github.com/mjrusso/slap/commit/fd2d1562b515e5831fa5378a2e958fade8d59a05"
        },
        "date": 1793800948559,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.13,
            "unit": "us",
            "extra": "p99 0.17 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 23.81,
            "unit": "us",
            "extra": "p99 40.69 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 26.58,
            "unit": "us",
            "extra": "p99 45.07 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 31.63,
            "unit": "us",
            "extra": "p99 53.77 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 252.74,
            "unit": "us",
            "extra": "p99 935.82 us, 16104 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 9401.22,
            "unit": "us",
            "extra": "p99 10226.17 us, 532 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 23.4,
            "unit": "us",
            "extra": "p99 42.24 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 18.5,
            "unit": "us",
            "extra": "p99 59.91 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 26.89,
            "unit": "us",
            "extra": "p99 46.18 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 19.53,
            "unit": "us",
            "extra": "p99 427.27 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 24.17,
            "unit": "us",
            "extra": "p99 44.53 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 43.82,
            "unit": "us",
            "extra": "p99 73.42 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.6,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.7,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2650,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3910,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 55,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 109,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 41.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 42.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 66738,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 89791,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 50,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 105,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 107.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 140.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.5,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 131.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 15.2,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 720.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 221.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 12.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 26,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1234.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1091,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 51.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 109.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1236.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 550.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 51.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 300.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 602,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 54.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 582.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2318.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 55.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 121.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1159,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "10f3cf6836fb032aff9b13a37aafbd1e2e425413",
          "message": "chore(slap): prepare 0.6.0 release",
          "timestamp": "2026-11-05T20:28:15-05:00",
          "tree_id": "67fcd5cbaef3190d1910ad3c9d478525a72d3c2c",
          "url": "https://github.com/mjrusso/slap/commit/10f3cf6836fb032aff9b13a37aafbd1e2e425413"
        },
        "date": 1793928973431,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.22 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 33.3,
            "unit": "us",
            "extra": "p99 56.27 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 31.08,
            "unit": "us",
            "extra": "p99 64.43 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 39.03,
            "unit": "us",
            "extra": "p99 62.63 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 248.77,
            "unit": "us",
            "extra": "p99 921.64 us, 17173 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6217.57,
            "unit": "us",
            "extra": "p99 8905.05 us, 779 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 33.92,
            "unit": "us",
            "extra": "p99 58.39 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 28.36,
            "unit": "us",
            "extra": "p99 107.97 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 25.73,
            "unit": "us",
            "extra": "p99 53.44 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 31.18,
            "unit": "us",
            "extra": "p99 1021.5 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 33.72,
            "unit": "us",
            "extra": "p99 56.63 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 43.84,
            "unit": "us",
            "extra": "p99 70.58 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.4,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.3,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2386,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3266,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 44,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 96,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 84.3,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 87.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64865,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86628,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 41,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 72,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 140.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 160.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 19,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 713.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 288.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 15.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 32.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1008.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1239.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 61.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 125,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1037.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 45.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 544.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 309.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 593.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 574.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2403.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 66.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 146.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 967.5,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "f2d1a93bbe187a8eaa6dcf3382cad6c50c55ec18",
          "message": "chore(slap_slatedb): add NIF checksums for 0.4.0",
          "timestamp": "2026-11-05T21:01:16-05:00",
          "tree_id": "b672bc1fcb5bb836b415d9d6e5bf3f7ea5f8bd3b",
          "url": "https://github.com/mjrusso/slap/commit/f2d1a93bbe187a8eaa6dcf3382cad6c50c55ec18"
        },
        "date": 1793930945141,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.11,
            "unit": "us",
            "extra": "p99 0.17 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 23.94,
            "unit": "us",
            "extra": "p99 39.02 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 27.15,
            "unit": "us",
            "extra": "p99 43.44 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 26.42,
            "unit": "us",
            "extra": "p99 47.37 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 227.38,
            "unit": "us",
            "extra": "p99 696.33 us, 19248 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6912.69,
            "unit": "us",
            "extra": "p99 7240.62 us, 722 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 22.38,
            "unit": "us",
            "extra": "p99 36.62 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 21.62,
            "unit": "us",
            "extra": "p99 1073.8 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 23.25,
            "unit": "us",
            "extra": "p99 39.72 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 20.48,
            "unit": "us",
            "extra": "p99 128.97 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 24.18,
            "unit": "us",
            "extra": "p99 40.33 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 28.21,
            "unit": "us",
            "extra": "p99 51.29 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.7,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.6,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2380,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3167,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 40,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 80,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 71.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 72.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64302,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86280,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 34,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 76,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 100.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 155.8,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 14.6,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 722.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 253.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 13.8,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 28.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1124.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1165.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 56.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 119,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1124.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 538.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 48.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 314.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 578.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 53.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 588.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2330.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 61.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 137.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1048.7,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "aae73266f94f3adcc507474d7b58a53799738e35",
          "message": "chore(slap): prepare 0.7.0 release",
          "timestamp": "2026-11-07T07:53:02-05:00",
          "tree_id": "f6a0a9ec123fe1d639644acf110b7313d0adb09a",
          "url": "https://github.com/mjrusso/slap/commit/aae73266f94f3adcc507474d7b58a53799738e35"
        },
        "date": 1794056854432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.11 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 12.73,
            "unit": "us",
            "extra": "p99 20.56 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 15.51,
            "unit": "us",
            "extra": "p99 29.39 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 16.16,
            "unit": "us",
            "extra": "p99 28.71 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 139.19,
            "unit": "us",
            "extra": "p99 466.23 us, 28166 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 9576.35,
            "unit": "us",
            "extra": "p99 10074.56 us, 532 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 12.46,
            "unit": "us",
            "extra": "p99 20.18 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 13.58,
            "unit": "us",
            "extra": "p99 144.58 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 11.36,
            "unit": "us",
            "extra": "p99 20.57 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 15.2,
            "unit": "us",
            "extra": "p99 322.27 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 11.94,
            "unit": "us",
            "extra": "p99 21.8 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 18.33,
            "unit": "us",
            "extra": "p99 29.58 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.4,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.1,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1653,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 6453,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 18,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 31,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 47.9,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 50.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 105.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64731,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85686,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 19,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 33,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 104.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 153.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 101.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 16.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 721.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 173.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 21,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1413.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 786.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 42.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 89.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1496.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 38.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 27,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 37.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 106.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 525.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 311.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 560.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 49.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 616.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2136.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 46.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1372.7,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "376c5d051e16587f4c7d1f39412f382d0a81fe57",
          "message": "docs(slap): reword the Slap moduledoc and the start_link/1 doc",
          "timestamp": "2026-11-07T21:14:07Z",
          "url": "https://github.com/mjrusso/slap/commit/376c5d051e16587f4c7d1f39412f382d0a81fe57"
        },
        "date": 1794238340733,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.11,
            "unit": "us",
            "extra": "p99 0.15 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 23.62,
            "unit": "us",
            "extra": "p99 38.43 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 25.84,
            "unit": "us",
            "extra": "p99 47.75 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 31.83,
            "unit": "us",
            "extra": "p99 48.57 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 232.33,
            "unit": "us",
            "extra": "p99 741.73 us, 18518 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6906.48,
            "unit": "us",
            "extra": "p99 8357.17 us, 691 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 23.56,
            "unit": "us",
            "extra": "p99 38.82 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 21.56,
            "unit": "us",
            "extra": "p99 107.54 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 23.63,
            "unit": "us",
            "extra": "p99 40.46 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 20.98,
            "unit": "us",
            "extra": "p99 433.57 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 23.97,
            "unit": "us",
            "extra": "p99 37.77 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 29.7,
            "unit": "us",
            "extra": "p99 49.87 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.7,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.6,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2369,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3188,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 46,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 76,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 68.6,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 70,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 122.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64374,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 86329,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 35,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 71,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 81,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.5,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.2,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 100.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 148.8,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 17.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 718.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 275.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 14.3,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 29.7,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1079.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1195.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 56.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 121.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1130.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 39.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 548.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 312.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 590.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 53.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 585.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2346.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 62.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 136,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1027.6,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1794841608966,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.08,
            "unit": "us",
            "extra": "p99 0.12 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 19.13,
            "unit": "us",
            "extra": "p99 35.75 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 21.22,
            "unit": "us",
            "extra": "p99 37.71 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 24.14,
            "unit": "us",
            "extra": "p99 50.74 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 160.99,
            "unit": "us",
            "extra": "p99 582.03 us, 25475 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5412.47,
            "unit": "us",
            "extra": "p99 6068.61 us, 915 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 18.42,
            "unit": "us",
            "extra": "p99 31.82 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 16.1,
            "unit": "us",
            "extra": "p99 431.73 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 18.55,
            "unit": "us",
            "extra": "p99 32.42 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 17.98,
            "unit": "us",
            "extra": "p99 511.28 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 18.28,
            "unit": "us",
            "extra": "p99 31.49 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 25.94,
            "unit": "us",
            "extra": "p99 50.74 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 102.8,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1843,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 2901,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 27,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 42,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 92.8,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 93.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64039,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85141,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 26,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 53,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 83.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 143.6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 163.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.5,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 121.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 14.2,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 721.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 204.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 23,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1393.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1325.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 46.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 594,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1034.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 49.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 33.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 32.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 38.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 106.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 523.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 47.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 320.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 555.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 51.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 612.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2194.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 51.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 167.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1155,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1795455549676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.13,
            "unit": "us",
            "extra": "p99 0.17 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 32,
            "unit": "us",
            "extra": "p99 52.13 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 32.74,
            "unit": "us",
            "extra": "p99 56.15 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 38.41,
            "unit": "us",
            "extra": "p99 63.78 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 253.7,
            "unit": "us",
            "extra": "p99 998.04 us, 16231 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 7325.74,
            "unit": "us",
            "extra": "p99 10134.11 us, 678 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 23.4,
            "unit": "us",
            "extra": "p99 35.86 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 18.67,
            "unit": "us",
            "extra": "p99 64.12 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 23.65,
            "unit": "us",
            "extra": "p99 36.87 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 23.12,
            "unit": "us",
            "extra": "p99 511.22 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 23.46,
            "unit": "us",
            "extra": "p99 40.47 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 30.01,
            "unit": "us",
            "extra": "p99 65.13 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 103.8,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.7,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2625,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3850,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 38,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 17.5,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 18.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 103.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 74.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 124.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 66384,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 88303,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 38,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 78,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 83.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 144.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 8.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 163.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 130.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 13.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 721.1,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 240.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 12.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 25.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1248.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1022.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 50.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 106.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1276.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 30.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 45.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 39.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 105.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 536.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 50.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 308.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 576.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 26.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 52.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 599.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2254.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 53.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 117.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1193.6,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1796064015526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.17 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 11.77,
            "unit": "us",
            "extra": "p99 25.3 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 12.8,
            "unit": "us",
            "extra": "p99 26.42 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 15.29,
            "unit": "us",
            "extra": "p99 30.94 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 148.9,
            "unit": "us",
            "extra": "p99 914.31 us, 24639 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6804.12,
            "unit": "us",
            "extra": "p99 7882.69 us, 731 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 11.85,
            "unit": "us",
            "extra": "p99 25.53 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 11.02,
            "unit": "us",
            "extra": "p99 407.76 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 11.82,
            "unit": "us",
            "extra": "p99 26.18 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 11.97,
            "unit": "us",
            "extra": "p99 56.66 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 12.04,
            "unit": "us",
            "extra": "p99 26.38 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 14.97,
            "unit": "us",
            "extra": "p99 30.06 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 101.9,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.3,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.6,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2486,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3412,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 17,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 36,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 69,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 72.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 65517,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87321,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 17,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 38,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 96.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 12.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 108.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 13.7,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 708.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 205,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 45.4,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1387.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 831.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 40.9,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 108.7,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1506.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 29.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 522.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 48,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 322.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 542.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 51.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 629.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2137.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 45.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 110.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1413.5,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1796669140102,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.08,
            "unit": "us",
            "extra": "p99 0.12 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 18.25,
            "unit": "us",
            "extra": "p99 30.17 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 22.25,
            "unit": "us",
            "extra": "p99 34.5 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 22.33,
            "unit": "us",
            "extra": "p99 37.13 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 169.64,
            "unit": "us",
            "extra": "p99 531.47 us, 24987 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6431.19,
            "unit": "us",
            "extra": "p99 7678.53 us, 773 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 18.03,
            "unit": "us",
            "extra": "p99 29.5 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 16.34,
            "unit": "us",
            "extra": "p99 40.12 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 18.21,
            "unit": "us",
            "extra": "p99 30.16 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 19.71,
            "unit": "us",
            "extra": "p99 85.73 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 17.88,
            "unit": "us",
            "extra": "p99 28.45 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 22.07,
            "unit": "us",
            "extra": "p99 38.44 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 133.6,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 52.6,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.1,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1895,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 2615,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 25,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 41,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 96.2,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 99,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 165.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64115,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85424,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 27,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 45,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 68.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 233.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 14.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 115.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 188.5,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 79.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 24.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 46.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 156.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 246.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 78.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 616,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 334.7,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.5,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 149.7,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 977.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 2679.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 61,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 613.4,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 654,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 65.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 38,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 115.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 33.4,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 183.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 37.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 147.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 524.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 126.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 260.2,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 571.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 206.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 431.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2912.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 55.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 206.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1106.1,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1797296038875,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.11,
            "unit": "us",
            "extra": "p99 0.19 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 32.89,
            "unit": "us",
            "extra": "p99 50.0 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 35,
            "unit": "us",
            "extra": "p99 60.11 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 38.85,
            "unit": "us",
            "extra": "p99 57.69 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 231.69,
            "unit": "us",
            "extra": "p99 846.57 us, 18369 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 5961.36,
            "unit": "us",
            "extra": "p99 7630.81 us, 823 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 25.92,
            "unit": "us",
            "extra": "p99 48.14 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 29.69,
            "unit": "us",
            "extra": "p99 295.88 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 34.46,
            "unit": "us",
            "extra": "p99 52.21 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 33.34,
            "unit": "us",
            "extra": "p99 488.44 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 24.74,
            "unit": "us",
            "extra": "p99 45.22 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 27.68,
            "unit": "us",
            "extra": "p99 50.49 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.1,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.9,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.8,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2255,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3113,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 31,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 57,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 60,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 63,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64184,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 85357,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 58,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 94,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 144.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 6.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.8,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 11.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 157.8,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 14.9,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 721.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 271.7,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 14.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 30.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1095.7,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1245.8,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 57.1,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 120.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1124.3,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 28.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 41.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 25.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 40.7,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 536.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 49.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 312.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 594.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 55.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 580,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2400.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 66.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 146.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 965.9,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1797863601255,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.15 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 34.41,
            "unit": "us",
            "extra": "p99 52.86 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 32.29,
            "unit": "us",
            "extra": "p99 61.46 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 40.23,
            "unit": "us",
            "extra": "p99 62.43 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 219.88,
            "unit": "us",
            "extra": "p99 754.47 us, 19450 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 6463.58,
            "unit": "us",
            "extra": "p99 8343.03 us, 763 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 34.8,
            "unit": "us",
            "extra": "p99 52.41 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 34.44,
            "unit": "us",
            "extra": "p99 312.53 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 35.22,
            "unit": "us",
            "extra": "p99 54.7 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 45.15,
            "unit": "us",
            "extra": "p99 778.59 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 39.49,
            "unit": "us",
            "extra": "p99 70.72 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 43.7,
            "unit": "us",
            "extra": "p99 65.29 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 53.7,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 103.3,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 2280,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 3024,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 39,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 62,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 80.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 83.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 73.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 123.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.3,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 64883,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 87031,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 62,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 104,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 86.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 137.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.9,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 14.4,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 21.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 22.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 105.3,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 147.5,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 14.4,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 720,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 274.6,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 14.9,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 32,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1045.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 1293.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 61,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 131.6,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1051.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 30,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 24.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 34.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 40.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 24.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 44.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 38.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 100.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 102.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 548.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 25.7,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 51.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 304.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 616.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 27.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 56.9,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 565.8,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2452.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 70.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 154,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 923.9,
            "unit": "requests/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1798472999239,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "memory: durable_seq (no runtime hop)",
            "value": 0.1,
            "unit": "us",
            "extra": "p99 0.12 us, 100000 samples"
          },
          {
            "name": "memory: put 100 B",
            "value": 13.29,
            "unit": "us",
            "extra": "p99 24.8 us, 100000 samples"
          },
          {
            "name": "memory: get hit",
            "value": 16.02,
            "unit": "us",
            "extra": "p99 26.0 us, 100000 samples"
          },
          {
            "name": "memory: get miss",
            "value": 15.79,
            "unit": "us",
            "extra": "p99 25.67 us, 100000 samples"
          },
          {
            "name": "memory: write, 100 puts",
            "value": 124.52,
            "unit": "us",
            "extra": "p99 364.72 us, 32648 samples"
          },
          {
            "name": "memory: scan 1,000 rows",
            "value": 4644.8,
            "unit": "us",
            "extra": "p99 5002.6 us, 1074 samples"
          },
          {
            "name": "memory: get 1 MiB",
            "value": 9.29,
            "unit": "us",
            "extra": "p99 21.15 us, 1000 samples"
          },
          {
            "name": "memory: put 1 MiB",
            "value": 12.13,
            "unit": "us",
            "extra": "p99 32.81 us, 1000 samples"
          },
          {
            "name": "memory: get 256 KiB",
            "value": 12.83,
            "unit": "us",
            "extra": "p99 23.04 us, 1000 samples"
          },
          {
            "name": "memory: put 256 KiB",
            "value": 13.91,
            "unit": "us",
            "extra": "p99 287.0 us, 1000 samples"
          },
          {
            "name": "memory: put 4 KiB",
            "value": 8.17,
            "unit": "us",
            "extra": "p99 20.6 us, 1000 samples"
          },
          {
            "name": "memory: get 4 KiB",
            "value": 12.85,
            "unit": "us",
            "extra": "p99 20.95 us, 1000 samples"
          },
          {
            "name": "s3: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: durable put p99",
            "value": 102,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p50",
            "value": 52.2,
            "unit": "ms"
          },
          {
            "name": "s3: durability lag p99",
            "value": 101.8,
            "unit": "ms"
          },
          {
            "name": "s3: object store requests per 1,000 writes",
            "value": 0.1,
            "unit": "requests"
          },
          {
            "name": "s3: get, no cache, p50",
            "value": 1462,
            "unit": "us"
          },
          {
            "name": "s3: get, no cache, p99",
            "value": 1987,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p50",
            "value": 17,
            "unit": "us"
          },
          {
            "name": "s3: get, warm cache, p99",
            "value": 28,
            "unit": "us"
          },
          {
            "name": "s3: reader lag p50",
            "value": 23.7,
            "unit": "ms"
          },
          {
            "name": "s3: reader lag p99",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p50",
            "value": 101,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p50",
            "value": 72.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: durability lag p99",
            "value": 122.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: object store requests per 1,000 writes",
            "value": 0.2,
            "unit": "requests"
          },
          {
            "name": "s3 +20ms: get, no cache, p50",
            "value": 62853,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, no cache, p99",
            "value": 83893,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p50",
            "value": 19,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: get, warm cache, p99",
            "value": 36,
            "unit": "us"
          },
          {
            "name": "s3 +20ms: reader lag p50",
            "value": 89.6,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: reader lag p99",
            "value": 141,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p50",
            "value": 5.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: durable put p99",
            "value": 6.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 5 ms: PUTs/s under load",
            "value": 164.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 10 ms: durable put p50",
            "value": 10.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: durable put p99",
            "value": 15.7,
            "unit": "ms"
          },
          {
            "name": "s3: flush 10 ms: PUTs/s under load",
            "value": 90.5,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 20 ms: durable put p50",
            "value": 20.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: durable put p99",
            "value": 21.8,
            "unit": "ms"
          },
          {
            "name": "s3: flush 20 ms: PUTs/s under load",
            "value": 47.4,
            "unit": "requests/s"
          },
          {
            "name": "s3: flush 100 ms: durable put p50",
            "value": 101.1,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: durable put p99",
            "value": 102.2,
            "unit": "ms"
          },
          {
            "name": "s3: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3: 8 shards: open all",
            "value": 89.2,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: durable put p99",
            "value": 12.8,
            "unit": "ms"
          },
          {
            "name": "s3: 8 shards: PUTs/s",
            "value": 721.6,
            "unit": "requests/s"
          },
          {
            "name": "s3: 16 shards: open all",
            "value": 159,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p50",
            "value": 11.1,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: durable put p99",
            "value": 16.2,
            "unit": "ms"
          },
          {
            "name": "s3: 16 shards: PUTs/s",
            "value": 1438.3,
            "unit": "requests/s"
          },
          {
            "name": "s3: 64 shards: open all",
            "value": 717.3,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p50",
            "value": 38.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: durable put p99",
            "value": 84.5,
            "unit": "ms"
          },
          {
            "name": "s3: 64 shards: PUTs/s",
            "value": 1602.1,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p50",
            "value": 23.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable put p99",
            "value": 32.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 5 ms: PUTs/s under load",
            "value": 40.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p50",
            "value": 23.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable put p99",
            "value": 33.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 10 ms: PUTs/s under load",
            "value": 41.5,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p50",
            "value": 23,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable put p99",
            "value": 24,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 20 ms: PUTs/s under load",
            "value": 42.6,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p50",
            "value": 101.2,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable put p99",
            "value": 103.3,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: flush 100 ms: PUTs/s under load",
            "value": 9.9,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 8 shards: open all",
            "value": 535.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p50",
            "value": 23.8,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: durable put p99",
            "value": 46.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 8 shards: PUTs/s",
            "value": 329,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 16 shards: open all",
            "value": 543.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p50",
            "value": 24.5,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: durable put p99",
            "value": 48.1,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 16 shards: PUTs/s",
            "value": 637,
            "unit": "requests/s"
          },
          {
            "name": "s3 +20ms: 64 shards: open all",
            "value": 2124.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p50",
            "value": 42.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: durable put p99",
            "value": 89.4,
            "unit": "ms"
          },
          {
            "name": "s3 +20ms: 64 shards: PUTs/s",
            "value": 1509.2,
            "unit": "requests/s"
          }
        ]
      }
    ],
    "slap_slatedb (higher is better)": [
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "589be1fcc1f71e1f63b19699030aa1b14a05d88c",
          "message": "chore(repo): link the benchmark charts and describe the new triggers",
          "timestamp": "2026-10-07T08:06:35-04:00",
          "tree_id": "e3c80da79a13973baef8edd005870ebbb3ad2d50",
          "url": "https://github.com/mjrusso/slap/commit/589be1fcc1f71e1f63b19699030aa1b14a05d88c"
        },
        "date": 1791376931118,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 145132,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 662449,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 123561,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 677048,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10450,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5785,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3031,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2869,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3877,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4043,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1983,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2099,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2074,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1236,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2213,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3570,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "03281318f4bbc491e02108bab4158a48174ab4be",
          "message": "ci: test running slap.server via Mix.install",
          "timestamp": "2026-10-07T21:55:31-04:00",
          "tree_id": "8fb92ca885eab21e75bf5348fe5b62feeb1246b9",
          "url": "https://github.com/mjrusso/slap/commit/03281318f4bbc491e02108bab4158a48174ab4be"
        },
        "date": 1791424969768,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 124323,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 670623,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 104088,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 662581,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10540,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5777,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3031,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2867,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3663,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3769,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1848,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1979,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1924,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1205,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2158,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3329,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "ebb5692be526532a00c728d08bb1ab201c2ce047",
          "message": "chore(repo): prepare slap_slatedb 0.2.0",
          "timestamp": "2026-10-08T22:15:38-04:00",
          "tree_id": "fec69e28e0c17e00380f60d264426046182a8379",
          "url": "https://github.com/mjrusso/slap/commit/ebb5692be526532a00c728d08bb1ab201c2ce047"
        },
        "date": 1791512840358,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 133079,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 607884,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 109483,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 722178,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10524,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5776,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3031,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2865,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3786,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3722,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1878,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2072,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1930,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1210,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2192,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3333,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "87c583e5cfbf457276f3ca84f5f6e3c183ae3ce6",
          "message": "chore(slap_slatedb): add NIF checksums for 0.2.0",
          "timestamp": "2026-10-08T22:30:53-04:00",
          "tree_id": "5554f1149afc59b6717b12571fe5295da5f8001a",
          "url": "https://github.com/mjrusso/slap/commit/87c583e5cfbf457276f3ca84f5f6e3c183ae3ce6"
        },
        "date": 1791513482889,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 135011,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 648929,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 113867,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 576967,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10495,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5785,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3039,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2872,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4496,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4453,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1923,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1897,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1998,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1212,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2264,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4243,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "a1987e027bbf1610427dc5610971fd5f8f35c292",
          "message": "docs(slap_slatedb): install 0.2.0 in the README",
          "timestamp": "2026-10-08T22:35:07-04:00",
          "tree_id": "ee8a9e2b9c351be2b7c3e89c328b4c25193a332b",
          "url": "https://github.com/mjrusso/slap/commit/a1987e027bbf1610427dc5610971fd5f8f35c292"
        },
        "date": 1791513840447,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 140526,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 732359,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 108242,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 609217,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10514,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5783,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3031,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2863,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3814,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3823,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2076,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2127,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2111,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1222,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2211,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3500,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "9bd02e24a00c6a538c8eedc7d64261f2d2f30158",
          "message": "chore(repo): prepare 0.2.0 of the remaining packages",
          "timestamp": "2026-10-09T02:48:08Z",
          "url": "https://github.com/mjrusso/slap/commit/9bd02e24a00c6a538c8eedc7d64261f2d2f30158"
        },
        "date": 1791816239579,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 634,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 161332,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 742528,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 145636,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 739864,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10480,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5793,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3036,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2831,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4054,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4708,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1410,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2074,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2194,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1090,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2147,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3579,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "0a0c2db7de8391c229334113b555d8e4446e29ab",
          "message": "docs(repo): clarify package selection in README preamble",
          "timestamp": "2026-10-16T09:40:16-04:00",
          "tree_id": "df8abf8992b14311ce94f14c0cd45dc7483ee1f8",
          "url": "https://github.com/mjrusso/slap/commit/0a0c2db7de8391c229334113b555d8e4446e29ab"
        },
        "date": 1792158760872,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 129728,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 654172,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 91651,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 661573,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10497,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5774,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3033,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2874,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3853,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3870,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1980,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2054,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2059,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1218,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2230,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3447,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "fd80305cbb966f1500b805f1481a8295e42f4971",
          "message": "ci: check README library examples in slap workflow",
          "timestamp": "2026-10-16T18:24:06-04:00",
          "tree_id": "30f09a1defc05b8c8fb6a655d9678c3499985fa4",
          "url": "https://github.com/mjrusso/slap/commit/fd80305cbb966f1500b805f1481a8295e42f4971"
        },
        "date": 1792189788236,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 219739,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 977947,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 155978,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 946074,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10518,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5785,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3043,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2878,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5750,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 5504,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2175,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2070,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2166,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1295,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2512,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 5442,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "1be4987eccbe8a32cea68f4986838c076a13b14e",
          "message": "chore(repo): prepare seven packages for 0.3.0",
          "timestamp": "2026-10-16T23:14:51Z",
          "url": "https://github.com/mjrusso/slap/commit/1be4987eccbe8a32cea68f4986838c076a13b14e"
        },
        "date": 1792412926792,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 132980,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 606116,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 117243,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 607607,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10493,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5780,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3026,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2852,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3665,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3737,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1967,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1961,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1984,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1182,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2113,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3294,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "444a36f11ba3bdbdbd7fb99a1a1780703cdfd442",
          "message": "chore(slap): prepare 0.4.0 release",
          "timestamp": "2026-10-21T01:54:18Z",
          "url": "https://github.com/mjrusso/slap/commit/444a36f11ba3bdbdbd7fb99a1a1780703cdfd442"
        },
        "date": 1793017792313,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 124628,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 601359,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 114397,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 644745,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10451,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5727,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3035,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2859,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3921,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3865,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2171,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1935,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2058,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1206,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2201,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3530,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "51e11ee8dbb714798a66eddfcea28ca1c4f65870",
          "message": "docs(slap_inspect): improve README",
          "timestamp": "2026-11-01T23:11:10-05:00",
          "tree_id": "e3742e615c4f1a83f54afae5ca7d8ace2932be4a",
          "url": "https://github.com/mjrusso/slap/commit/51e11ee8dbb714798a66eddfcea28ca1c4f65870"
        },
        "date": 1793594068613,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 132650,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 633834,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 123438,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 634015,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10505,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5768,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3033,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2870,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4032,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4025,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2084,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2121,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2224,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1237,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2215,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3598,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "d7ed350f04f1b1e8e4bd929289d6a6510a74035a",
          "message": "chore(slap): prepare 0.5.0 release",
          "timestamp": "2026-11-02T09:48:24-05:00",
          "tree_id": "ab9740190cf9e69ca187e78f89ee6212a26d903d",
          "url": "https://github.com/mjrusso/slap/commit/d7ed350f04f1b1e8e4bd929289d6a6510a74035a"
        },
        "date": 1793631295876,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 144726,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 684041,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 116232,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 656858,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10590,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5781,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3034,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2852,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3817,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3793,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1919,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1891,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2129,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1199,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2190,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3505,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "1398f48dd2df1f85148fd311da4192616acddb2e",
          "message": "docs(slap_cluster): link the probe child id to its source",
          "timestamp": "2026-11-02T15:01:25Z",
          "url": "https://github.com/mjrusso/slap/commit/1398f48dd2df1f85148fd311da4192616acddb2e"
        },
        "date": 1793631852650,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 144320,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 625039,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 121339,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 633673,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10532,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5780,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3039,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2880,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4549,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4436,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1890,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1954,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2020,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1214,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2239,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4128,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "1398f48dd2df1f85148fd311da4192616acddb2e",
          "message": "docs(slap_cluster): link the probe child id to its source",
          "timestamp": "2026-11-02T10:01:25-05:00",
          "tree_id": "8f20b9539923e24fe0c85dbb463419e071c2e598",
          "url": "https://github.com/mjrusso/slap/commit/1398f48dd2df1f85148fd311da4192616acddb2e"
        },
        "date": 1793632194852,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 135020,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 664033,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 115168,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 666356,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10479,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5768,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3038,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2877,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3836,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3944,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1986,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2054,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2014,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1203,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2179,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3425,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "847c12ff5ca5d5ee69c52040057b140ebe7a3e94",
          "message": "chore(slap_slatedb): add NIF checksums for 0.3.0",
          "timestamp": "2026-11-02T10:05:51-05:00",
          "tree_id": "d4676f660bc515d3de7427c34cb8f0b0d93bba1a",
          "url": "https://github.com/mjrusso/slap/commit/847c12ff5ca5d5ee69c52040057b140ebe7a3e94"
        },
        "date": 1793632518135,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 186223,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 926827,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 157608,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 925540,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10464,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5799,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3034,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2882,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5516,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 5813,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2227,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2394,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2512,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1235,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2478,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 5397,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "fd2d1562b515e5831fa5378a2e958fade8d59a05",
          "message": "docs(repo): make README's slap link consistent with other packages",
          "timestamp": "2026-11-04T08:20:34-05:00",
          "tree_id": "baa8b07052229dcda7f1e42cf31e9aa40b331323",
          "url": "https://github.com/mjrusso/slap/commit/fd2d1562b515e5831fa5378a2e958fade8d59a05"
        },
        "date": 1793800951912,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 152807,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 650111,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 123232,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 659022,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10510,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5776,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3030,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2880,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4806,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4733,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1898,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1924,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1827,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1173,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2252,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4311,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "10f3cf6836fb032aff9b13a37aafbd1e2e425413",
          "message": "chore(slap): prepare 0.6.0 release",
          "timestamp": "2026-11-05T20:28:15-05:00",
          "tree_id": "67fcd5cbaef3190d1910ad3c9d478525a72d3c2c",
          "url": "https://github.com/mjrusso/slap/commit/10f3cf6836fb032aff9b13a37aafbd1e2e425413"
        },
        "date": 1793928976703,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 146103,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 673469,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 88089,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 551481,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10526,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5772,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3033,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2850,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3884,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3978,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2092,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2061,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1945,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1209,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2204,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3593,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "f2d1a93bbe187a8eaa6dcf3382cad6c50c55ec18",
          "message": "chore(slap_slatedb): add NIF checksums for 0.4.0",
          "timestamp": "2026-11-05T21:01:16-05:00",
          "tree_id": "b672bc1fcb5bb836b415d9d6e5bf3f7ea5f8bd3b",
          "url": "https://github.com/mjrusso/slap/commit/f2d1a93bbe187a8eaa6dcf3382cad6c50c55ec18"
        },
        "date": 1793930947596,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 149734,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 648761,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 127250,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 681338,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10540,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5793,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3040,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2889,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4348,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4295,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1956,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2098,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2051,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1237,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2287,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3895,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "committer": {
            "email": "mjr@mjrusso.com",
            "name": "Michael Russo",
            "username": "mjrusso"
          },
          "distinct": true,
          "id": "aae73266f94f3adcc507474d7b58a53799738e35",
          "message": "chore(slap): prepare 0.7.0 release",
          "timestamp": "2026-11-07T07:53:02-05:00",
          "tree_id": "f6a0a9ec123fe1d639644acf110b7313d0adb09a",
          "url": "https://github.com/mjrusso/slap/commit/aae73266f94f3adcc507474d7b58a53799738e35"
        },
        "date": 1794056857310,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 204084,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 828329,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 153397,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 850087,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 9679,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5787,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3035,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2885,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5641,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 5755,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2279,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2155,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1977,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1215,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2407,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 5186,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "376c5d051e16587f4c7d1f39412f382d0a81fe57",
          "message": "docs(slap): reword the Slap moduledoc and the start_link/1 doc",
          "timestamp": "2026-11-07T21:14:07Z",
          "url": "https://github.com/mjrusso/slap/commit/376c5d051e16587f4c7d1f39412f382d0a81fe57"
        },
        "date": 1794238344224,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 150852,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 579576,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 131719,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 682291,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10504,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5776,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3041,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2874,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4191,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4298,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2085,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2154,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2091,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1224,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2267,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3824,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1794841613911,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 174060,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 771248,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 147377,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 797544,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10469,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5768,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3038,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2886,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5553,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3997,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2415,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1915,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2361,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1261,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2394,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4378,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1795455553008,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 142370,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 643687,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 122323,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 572312,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10408,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5762,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3028,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2883,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4857,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4860,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1827,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1914,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1902,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1201,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2310,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4475,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1796064018457,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 185799,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 774593,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 147558,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 829944,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10521,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5793,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3040,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2835,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5543,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 5794,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 1998,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2127,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2039,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1270,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2467,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 5306,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1796669143220,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 631,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 166874,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 792299,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 142244,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 741730,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 7242,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5055,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 2928,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2459,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3860,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 2511,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2119,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 1901,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2108,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1014,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 1686,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 4135,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1797296042369,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 142168,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 697253,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 120261,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 724953,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10543,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5799,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3036,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2883,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 4167,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 4217,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2058,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2107,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2161,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1225,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2220,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3557,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1797863604107,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 150167,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 680735,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 127989,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 731342,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10503,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5777,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3034,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2879,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 3947,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 3937,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2021,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2084,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 1938,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 632,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1192,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2158,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 3393,
            "unit": "ops/s"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "committer": {
            "name": "Michael Russo",
            "username": "mjrusso",
            "email": "mjr@mjrusso.com"
          },
          "id": "a7a8a998887c58c4d7f99993749afbac9b190d65",
          "message": "chore(slap): prepare 0.7.1 release",
          "timestamp": "2026-11-10T14:36:12Z",
          "url": "https://github.com/mjrusso/slap/commit/a7a8a998887c58c4d7f99993749afbac9b190d65"
        },
        "date": 1798473001859,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "s3: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: writes x16",
            "value": 244245,
            "unit": "ops/s"
          },
          {
            "name": "s3: scan",
            "value": 1050200,
            "unit": "rows/s"
          },
          {
            "name": "s3 +20ms: durable puts x64",
            "value": 631,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: writes x16",
            "value": 161597,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: scan",
            "value": 955064,
            "unit": "rows/s"
          },
          {
            "name": "s3: flush 5 ms: durable puts x64",
            "value": 10504,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 10 ms: durable puts x64",
            "value": 5795,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 20 ms: durable puts x64",
            "value": 3036,
            "unit": "ops/s"
          },
          {
            "name": "s3: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3: 8 shards: durable puts",
            "value": 2886,
            "unit": "ops/s"
          },
          {
            "name": "s3: 16 shards: durable puts",
            "value": 5750,
            "unit": "ops/s"
          },
          {
            "name": "s3: 64 shards: durable puts",
            "value": 6162,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 5 ms: durable puts x64",
            "value": 2165,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 10 ms: durable puts x64",
            "value": 2157,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 20 ms: durable puts x64",
            "value": 2415,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: flush 100 ms: durable puts x64",
            "value": 633,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 8 shards: durable puts",
            "value": 1297,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 16 shards: durable puts",
            "value": 2501,
            "unit": "ops/s"
          },
          {
            "name": "s3 +20ms: 64 shards: durable puts",
            "value": 5700,
            "unit": "ops/s"
          }
        ]
      }
    ]
  }
}