# PinjamLab

Aplikasi peminjaman ruang dan laboratorium sekolah — Next.js, Supabase, Tailwind CSS.

**Alamat Vercel:** https://pinjamlab-wine.vercel.app/
**Password Admin:** SharaIsvalda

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