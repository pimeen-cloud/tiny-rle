[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins

Slug kompetisi: `u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`

Entri make.fun: encoder run-length terpendek dalam byte untuk Node 22,
hanya memakai modul bawaan, tanpa akses network.

## Spesifikasi

- Program: `main.mjs` (Node 22, modul bawaan saja, tanpa network).
- Input dari stdin:
  - Baris pertama: integer `T` (1..100), jumlah string.
  - Lalu `T` baris string ASCII huruf besar, tidak kosong,
    panjang 1..10000.
- Output: `T` baris hasil run-length encoding. Setiap run maksimal
  karakter yang sama ditulis sebagai `<count><char>`.
- Contoh:
  - `AAABBC` -> `3A2B1C`
  - `ZZZZZ` -> `5Z`
  - `ABBBAA` -> `1A3B2A`
- Kode terpendek dalam byte menang; target entri ini <= 130 byte.
  Ukuran `main.mjs` saat ini: 119 byte.
- `main.readable.mjs` adalah versi terbaca dengan logika yang sama.

## Cara kerja

1. Seluruh stdin dibaca sekaligus dengan `readFileSync(0, 'utf8')`
   dari modul bawaan `fs`.
2. Baris pertama (nilai `T`) dibuang dengan `replace(/.*\n/, '')`,
   lalu `trim()` membuang newline di akhir input.
3. Setiap run maksimal diganti memakai regex `/(.)\1*/g`:
   pola ini mencocokkan satu karakter diikuti pengulangan karakter
   yang sama, dan callback menggantinya dengan panjang run diikuti
   karakternya. Karena `.` tidak mencocokkan newline, pemisah baris
   antarstring tetap utuh, sehingga output tetap `T` baris.

## Cara uji

```sh
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' | node main.mjs
```

Output yang diharapkan:

```text
3A2B1C
5Z
1A3B2A
```

Versi terbaca dapat diuji dengan cara yang sama:

```sh
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' | node main.readable.mjs
```
