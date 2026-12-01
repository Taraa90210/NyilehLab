-- ============================================================
-- PinjamLab – database.sql
-- Jalankan sekali di SQL Editor Supabase.
-- ============================================================

-- 1. Reset & ekstensi
drop table if exists public.peminjaman cascade;
drop table if exists public.ruang cascade;
drop function if exists public.cek_peminjaman_baru() cascade;
drop function if exists public.tolak_bentrok_menunggu() cascade;

create extension if not exists btree_gist;

-- 2. Tabel ruang
create table public.ruang (
  id        bigint generated always as identity primary key,
  nama      text    not null unique,
  jenis     text    not null,
  kapasitas integer not null,
  lokasi    text    not null,
  aktif     boolean not null default true,
  constraint ruang_nama_panjang  check (char_length(btrim(nama)) between 3 and 40),
  constraint ruang_jenis_valid   check (jenis in ('lab', 'kelas', 'aula')),
  constraint ruang_kapasitas_pos check (kapasitas > 0),
  constraint ruang_lokasi_isi    check (char_length(btrim(lokasi)) > 0)
);

-- 3. Tabel peminjaman
create table public.peminjaman (
  id           bigint generated always as identity primary key,
  ruang_id     bigint  not null references public.ruang (id) on delete restrict,
  peminjam     text    not null,
  keperluan    text    not null,
  tanggal      date    not null,
  mulai        time    not null,
  selesai      time    not null,
  jumlah_orang integer not null,
  status       text    not null default 'menunggu',
  alasan_tolak text,
  dibuat       timestamptz not null default now(),
  constraint pem_peminjam_panjang  check (char_length(btrim(peminjam)) between 3 and 40),
  constraint pem_keperluan_panjang check (char_length(btrim(keperluan)) between 5 and 120),
  constraint pem_jumlah_pos        check (jumlah_orang > 0),
  constraint pem_status_valid      check (status in ('menunggu', 'disetujui', 'ditolak')),
  constraint pem_jam_valid         check (mulai >= time '07:00' and selesai <= time '17:00' and selesai > mulai),
  constraint pem_durasi_maks       check (selesai - mulai <= interval '3 hours'),
  constraint pem_hari_kerja        check (extract(isodow from tanggal) between 1 and 5),
  constraint pem_alasan_tolak      check (status <> 'ditolak' or char_length(btrim(coalesce(alasan_tolak, ''))) >= 5)
);

create index peminjaman_ruang_tanggal_idx on public.peminjaman (ruang_id, tanggal);

-- 4. Exclusion constraint: cegah bentrok antar peminjaman disetujui
-- Rentang [mulai, selesai) setengah terbuka agar jam menempel diizinkan.
alter table public.peminjaman
  add constraint pem_tanpa_bentrok
  exclude using gist (
    ruang_id with =,
    tsrange(tanggal + mulai, tanggal + selesai, '[)') with &&
  ) where (status = 'disetujui');

-- 5. Trigger: validasi yang tidak bisa jadi CHECK (baca tabel lain / tanggal hari ini)
create or replace function public.cek_peminjaman_baru()
returns trigger
language plpgsql
as $$
declare
  v_kapasitas integer;
  v_aktif     boolean;
begin
  select kapasitas, aktif into v_kapasitas, v_aktif
    from public.ruang where id = new.ruang_id;

  if v_aktif is not true then
    raise exception 'Ruang tidak aktif atau tidak ditemukan';
  end if;
  if new.jumlah_orang > v_kapasitas then
    raise exception 'Jumlah orang melebihi kapasitas ruang (maks %)', v_kapasitas;
  end if;
  if new.tanggal < current_date then
    raise exception 'Tanggal peminjaman tidak boleh lampau';
  end if;
  if new.tanggal > current_date + 60 then
    raise exception 'Tanggal peminjaman paling jauh 60 hari ke depan';
  end if;
  return new;
end;
$$;

create trigger trg_cek_peminjaman_baru
  before insert on public.peminjaman
  for each row execute function public.cek_peminjaman_baru();

-- 6. Trigger: tolak otomatis permohonan menunggu yang bentrok saat ada yang disetujui
create or replace function public.tolak_bentrok_menunggu()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'disetujui' and old.status is distinct from 'disetujui' then
    update public.peminjaman
       set status = 'ditolak',
           alasan_tolak = 'Bentrok dengan permohonan lain yang sudah disetujui'
     where id <> new.id
       and ruang_id = new.ruang_id
       and tanggal = new.tanggal
       and status = 'menunggu'
       and mulai < new.selesai
       and selesai > new.mulai;
  end if;
  return null;
end;
$$;

create trigger trg_tolak_bentrok_menunggu
  after update of status on public.peminjaman
  for each row execute function public.tolak_bentrok_menunggu();

-- 7. Row Level Security
alter table public.ruang      enable row level security;
alter table public.peminjaman enable row level security;

-- Publik hanya baca ruang
create policy "publik boleh baca ruang"
  on public.ruang for select
  to anon, authenticated
  using (true);

-- Cabut semua hak dari peran publik pada peminjaman
revoke all on public.peminjaman from anon, authenticated;
-- Batasi ruang: hanya select untuk publik
revoke insert, update, delete on public.ruang from anon, authenticated;
grant select on public.ruang to anon, authenticated;

-- 8. Data contoh (fiktif)
insert into public.ruang (nama, jenis, kapasitas, lokasi, aktif) values
  ('Lab Komputer 1', 'lab',   32,  'Gedung A lantai 1', true),
  ('Lab Komputer 2', 'lab',   30,  'Gedung A lantai 2', true),
  ('Lab Jaringan',   'lab',   24,  'Gedung B lantai 1', true),
  ('Kelas X-1',      'kelas', 36,  'Gedung C lantai 1', true),
  ('Kelas XI-2',     'kelas', 36,  'Gedung C lantai 2', true),
  ('Aula Utama',     'aula',  200, 'Gedung D',          true),
  ('Lab Multimedia', 'lab',   28,  'Gedung B lantai 2', false);

with t (nama_ruang, peminjam, keperluan, hari, mulai, selesai, orang, status, alasan) as (
  values
  ('Lab Komputer 1', 'Budi Santoso',  'Ujian praktik pemrograman web',  0, '08:00', '10:00',  30, 'disetujui', null::text),
  ('Lab Komputer 1', 'Siti Rahma',    'Pelatihan Excel untuk guru',     0, '10:00', '12:00',  20, 'disetujui', null),
  ('Lab Komputer 2', 'Andi Wijaya',   'Latihan lomba kompetensi siswa', 1, '13:00', '15:00',  15, 'menunggu',  null),
  ('Lab Komputer 2', 'Dewi Lestari',  'Remedial basis data',            1, '14:00', '16:00',  18, 'menunggu',  null),
  ('Aula Utama',     'Rina Putri',    'Rapat orang tua siswa',          1, '09:00', '12:00', 150, 'disetujui', null),
  ('Kelas X-1',      'Joko Prasetyo', 'Les tambahan matematika',        2, '13:00', '15:00',  30, 'ditolak',   'Ruang dipakai kegiatan sekolah'),
  ('Lab Jaringan',   'Maya Sari',     'Praktik konfigurasi router',     2, '07:30', '10:30',  20, 'disetujui', null),
  ('Kelas XI-2',     'Fajar Nugroho', 'Rapat pengurus OSIS',            3, '15:00', '17:00',  25, 'menunggu',  null)
)
insert into public.peminjaman
  (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status, alasan_tolak)
select r.id, t.peminjam, t.keperluan,
       (date_trunc('week', current_date)::date + 7 + t.hari),
       t.mulai::time, t.selesai::time, t.orang, t.status, t.alasan
  from t join public.ruang r on r.nama = t.nama_ruang;

-- ============================================================
-- Perintah uji pelanggaran aturan (jalankan satu per satu, semua harus GAGAL)
-- ============================================================
-- 1. bentrok: Lab Komputer 1, Senin minggu depan 09:00-11:00
-- insert into public.peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status)
-- select id, 'Uji Coba', 'Uji bentrok jadwal', date_trunc('week', current_date)::date + 7, '09:00', '11:00', 5, 'disetujui'
--   from public.ruang where nama = 'Lab Komputer 1';

-- 2. jam di luar rentang 07:00-17:00
-- insert into public.peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang)
-- select id, 'Uji Coba', 'Uji jam di luar rentang', date_trunc('week', current_date)::date + 7, '06:00', '08:00', 5
--   from public.ruang where nama = 'Kelas X-1';

-- 3. hari Sabtu
-- insert into public.peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang)
-- select id, 'Uji Coba', 'Uji hari Sabtu', date_trunc('week', current_date)::date + 12, '08:00', '09:00', 5
--   from public.ruang where nama = 'Kelas X-1';

-- 4. jumlah orang melebihi kapasitas (Lab Jaringan maks 24)
-- insert into public.peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang)
-- select id, 'Uji Coba', 'Uji kapasitas ruang', date_trunc('week', current_date)::date + 7, '13:00', '14:00', 40
--   from public.ruang where nama = 'Lab Jaringan';

-- 5. hapus ruang yang pernah dipinjam (harus gagal FK restrict)
-- delete from public.ruang where nama = 'Lab Komputer 1';

-- ============================================================
-- Uji yang HARUS BERHASIL: jam menempel (rentang setengah terbuka)
-- ============================================================
-- insert into public.peminjaman (ruang_id, peminjam, keperluan, tanggal, mulai, selesai, jumlah_orang, status)
-- select id, 'Uji Coba', 'Uji jam menempel', date_trunc('week', current_date)::date + 7, '12:00', '13:00', 5, 'disetujui'
--   from public.ruang where nama = 'Lab Komputer 1';
