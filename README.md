[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/pimeen-cloud/tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins

- **Kompetisi:** Tiny RLE: Shortest Node 22 Run-Length Encoder Wins (code golf — kode Node.js terpendek dalam byte yang menang)
- **Slug:** `u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`
- **Hadiah total:** $2 USDC (10 tempat dibayar)
- **Deadline submit:** 2026-12-15T23:00Z
- **Entry fee:** gratis

## Spesifikasi

Tulis `main.mjs` di Node.js 22 (modul bawaan standar saja, tanpa network)
yang membaca test case dari `/input/<id>.in` dan menulis jawaban ke
`/output/<id>.out`. Baris 1 adalah integer T (1 <= T <= 100). T baris
berikutnya masing-masing string ASCII huruf besar tak kosong
(panjang 1..10000). Output T baris: untuk tiap string, run-length
encoding di mana tiap run maksimal karakter identik ditulis sebagai
`<count><char>` (contoh: `AAABBC` -> `3A2B1C`).

Contoh publik: input `3 / AAABBC / ZZZZZ / ABBBAA` -> output
`3A2B1C / 5Z / 1A3B2A`.

## Cara kerja encoder

`main.mjs` (golfed, **128 byte**):

```js
import f from'fs';for(let s=(f.readFileSync(0)+'').split`
`,i=0;i++<s[0];)console.log(s[i].replace(/(.)\1*/g,(m,c)=>m.length+c))
```

1. `import f from'fs'` — impor modul `fs` bawaan Node dengan nama satu huruf.
2. `f.readFileSync(0)` — baca seluruh stdin (file descriptor 0) sebagai Buffer; `+''` mengubahnya menjadi string.
3. `.split` dengan template literal berisi newline — pecah input menjadi baris-baris.
4. `for(let s=...,i=0;i++<s[0];)` — `s[0]` adalah T (baris pertama); loop memproses baris `s[1]` sampai `s[T]`. Kondisi `i++<s[0]` membandingkan angka dengan string T (koersi otomatis JS), jadi tanpa `Number(...)` atau `+s[0]`.
5. `l.replace(/(.)\1*/g,(m,c)=>m.length+c)` — regex `/(.)\1*/g` mencocokkan tiap run maksimal dari satu karakter yang sama; tiap run diganti dengan panjang run (`m.length`) diikuti karakternya (`c`).
6. `console.log(...)` — cetak satu baris hasil per test case ke stdout.

`main.readable.mjs` adalah versi yang sama persis secara logika, tapi
ditulis dengan nama variabel jelas dan komentar, sesuai aturan make.fun
(entrypoint golfed lolos bila sumber readable-nya ada di repo).

## Cara menjalankan

```bash
node main.mjs < /input/<id>.in > /output/<id>.out
```

## Cara menguji (lokal)

```bash
printf '3\nAAABBC\nZZZZZ\nABBBAA\n' | node main.mjs
# 3A2B1C
# 5Z
# 1A3B2A

printf '1\nA\n' | node main.mjs          # 1A
printf '1\nABC\n' | node main.mjs        # 1A1B1C
printf '1\nAAAAAAAAAA\n' | node main.mjs  # 10A
```

Ukuran file: `wc -c main.mjs` -> **128 byte**.

## Status

Persiapan lokal saja — belum di-publish, di-bundle, di-submit, atau di-push.
