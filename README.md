[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE — Shortest Node 22 Run-Length Encoding

Slug kompetisi: `u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`

Entrypoint resmi: `main.ts` di root repo (runtime Node 22).

## Spesifikasi

Input dari stdin:

- Baris pertama: integer `T` (1..100).
- Berikutnya `T` baris string ASCII huruf besar tak kosong, masing-masing panjang 1..10000.

Output: `T` baris run-length encoding. Setiap run maksimal karakter yang sama ditulis sebagai `<count><char>`.

Contoh:

```text
Input:
3
AAABBC
ZZZZZ
ABBBAA

Output:
3A2B1C
5Z
1A3B2A
```

## Cara kerja

`main.ts` membaca seluruh stdin secara sinkron dengan modul bawaan `fs`, memecahnya menjadi token berdasarkan whitespace, melewati token pertama (`T`), lalu untuk tiap string mengganti setiap run maksimal yang cocok dengan regex `/(.)\1*/g` menjadi panjang run diikuti karakternya. Tanpa dependensi eksternal dan tanpa akses network. Kode ditulis sebagai JavaScript polos yang valid sebagai TypeScript, sehingga berjalan langsung di Node 22 tanpa langkah build.

## Cara uji

```bash
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' | node main.ts
# 3A2B1C
# 5Z
# 1A3B2A
```

Kasus tepi yang sudah diuji: satu karakter (`Q` -> `1Q`), semua karakter berbeda (`ABCDEFGHIJ` -> `1A1B1C1D1E1F1G1H1I1J`), dan run sepanjang 10000 (`A` x 10000 -> `10000A`).

## Ukuran

Ukuran `main.ts`: **126 byte**.
