# PinjamLab

Aplikasi peminjaman ruang dan laboratorium sekolah — Next.js, Supabase, Tailwind CSS.

**Alamat Vercel:** _(diisi setelah deploy)_

---

## 1. Cara Menjalankan di Laptop

```bash
npm install
npm run dev
```

Variabel lingkungan yang dibutuhkan (buat `.env.local` berisi):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SECRET_KEY=
ADMIN_PASSWORD=
SESSION_SECRET=
```

---

## 2. Daftar Halaman

| Rute | Fungsi |
|---|---|
| `/` | Beranda: daftar ruang aktif |
| `/ruang` | Daftar ruang aktif, filter jenis |
| `/ruang/[id]` | Detail ruang dan jadwal disetujui |
| `/pinjam` | Formulir pengajuan peminjaman |
| `/peminjaman` | Jadwal publik (semua yang disetujui) |
| `/cek` | Cek status permohonan |
| `/login` | Login admin |
| `/admin` | Daftar permohonan + setujui/tolak |
| `/admin/ruang` | Kelola ruang (tambah, nonaktif, hapus) |

---

## 3. Aturan Bisnis & Lapisan

| Aturan | Lapisan |
|---|---|
| Tanggal hari kerja, tidak lampau, ≤ 60 hari | Server Action + DB trigger |
| Jam 07:00–17:00, selesai > mulai, durasi ≤ 3 jam | Server Action + DB CHECK |
| Jumlah orang ≤ kapasitas ruang | Server Action + DB trigger |
| Ruang harus aktif | Server Action + DB trigger |
| Tidak bentrok dengan yang disetujui | Server Action + DB exclusion constraint |
| Dua menunggu bentrok boleh | Hanya DB (tidak ada constraint untuk menunggu) |
| Setujui satu → menunggu bentrok lain otomatis ditolak | DB trigger `tolak_bentrok_menunggu` |
| Tolak wajib alasan ≥ 5 huruf | Server Action + DB CHECK |
| Ruang pernah dipinjam tidak bisa dihapus | DB FK RESTRICT |

---

## 4. Keamanan

- `SUPABASE_SECRET_KEY` hanya ada di server (`import "server-only"`); tidak pernah dikirim ke browser.
- RLS aktif di semua tabel. Kunci publik (anon) hanya bisa baca tabel `ruang`. Tabel `peminjaman` tidak bisa diakses sama sekali dengan kunci publik.
- Sesi admin: HMAC-SHA256 cookie `httpOnly`, ditandatangani dengan `SESSION_SECRET`.
- Middleware Next.js memblokir semua `/admin*` route tanpa sesi valid; layout admin juga memanggil `pastikanAdmin()` ulang.
- Nama peminjam tidak tampil di halaman publik; `/cek` butuh nomor + nama yang cocok (pesan galat sama untuk keduanya agar tidak bocor).

---

## 5. Satu Masalah yang Ditemui

**Gejala:** `tambahRuang` Server Action berjalan dua kali saat form disubmit berulang karena state Zod-nya di-reset.  
**Penyebab:** `useActionState` tidak di-reset antara render, sehingga hasil sebelumnya masih terbaca.  
**Perbaikan:** Render komponen sukses terpisah (early return) sehingga form tidak bisa disubmit ulang setelah berhasil.

---

## 6. Bagian yang Belum Selesai

- Edit ruang (ubah nama/kapasitas/lokasi) belum ada halaman terpisah — hanya tambah dan toggle aktif.
- Tidak ada pagination di halaman admin untuk permohonan yang banyak.
