export type Ruang = {
  id: number;
  nama: string;
  jenis: "lab" | "kelas" | "aula";
  kapasitas: number;
  lokasi: string;
  aktif: boolean;
};
