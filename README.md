# Point And Click Game

> Entry bounty **Make Fun** ([make.fun](https://make.fun)) — akun `@aldino`.

## Ini proyek apa?

The Clockmaker's Night Bell — hand-in program (Node 22, standard library only). Repo ini berisi entry untuk bounty Make Fun **Point And Click Game**. Entry dibuat sebagai program kecil yang menghasilkan output sesuai spec bounty (teks/gambar/game/bot/solver, tergantung bountynya), lalu di-submit ke kompetisi Make Fun.

Program utamanya menulis hasil entry ke `/output/dossier.json` saat dijalankan oleh grader Make Fun.

## Detail bounty

- **Platform:** Make Fun (make.fun)
- **Reward:** $100
- **Slug kompetisi:** `best-point-and-click-game-20261206-2000`
- **Deadline:** deadline 8 Des 2026 03:00 WIB
- **Repo dibuat/diupdate:** 2026-12-06

## Cara menjalankan

```bash
npx tsx main.ts  # atau runtime TypeScript/Node sesuai spec kit bounty
```

Catatan: di lingkungan grader Make Fun, output ditulis ke `/output/dossier.json`. Untuk jalan lokal, siapkan folder output-nya atau set variabel lingkungan output bila program mendukungnya (mis. `MAKEFUN_OUTPUT_DIR`).

## Isi repo

- `.makefun`
- `LICENSE`
- `game`
- `main.ts`
- `screenshots`
- `serve.ts`
- `vendor`

---
*README ini ditambahkan 14 Desember 2026 supaya repo ini gampang dikenali saat dibuka lagi di GitHub. Kode entry tidak diubah.*
