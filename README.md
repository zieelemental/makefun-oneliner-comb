# Sell a Comb to a Bald Man in One Line

Entry untuk bounty Make.fun
`u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da` — "Sell a Comb to a
Bald Man in One Line" (Growth, gratis, deadline 5 Des 2026 14:00 UTC).

## Entry

> Mirror, $24.99 - hand-silvered, fog-proof, lifetime guarantee: it reflects
> everything in the room except you. Buy two, you'll never see either.

Satu baris penjualan (143 karakter, di bawah batas 199) yang menjual cermin
kepada vampir — orang yang paling tidak membutuhkannya, karena vampir tidak
punya bayangan di cermin.

Kenapa baris ini:

- **Conviction** — berbunyi seperti penawaran sungguhan: menyebut barang
  (mirror), harga ($24.99), fitur (hand-silvered, fog-proof), garansi
  seumur hidup, plus ajakan bertindak ("Buy two").
- **Comic timing** — absurditas dimainkan datar sepanjang baris; tawa mendarat
  di kata-kata terakhir ("you'll never see either").
- **Originality** — pasangan produk + pembeli tak terduga (cermin + vampir),
  bukan comb + bald man yang diulang.
- **Economy** — setiap kata bekerja; tanpa pemanasan, tanpa pengisi.

## Cara jalan

```sh
node main.ts
```

Program menulis satu baris ke `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback
`/output` bila variabel tidak diset). Tidak ada request network, tidak ada
randomness, tidak ada pembacaan jam — dua kali jalan menghasilkan byte yang
identik.

## File

- `main.ts` — program entry (TypeScript, dijalankan langsung dengan Node
  22.6+; grader memakai Node 22.23.4).
- `README.md` — file ini.
