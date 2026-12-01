import { z } from "zod";

export const peminjamanSchema = z.object({
  ruang_id: z.coerce.number().int().positive("Pilih ruang."),
  peminjam: z
    .string()
    .trim()
    .min(3, "Nama peminjam minimal 3 huruf.")
    .max(40, "Nama peminjam maksimal 40 huruf."),
  keperluan: z
    .string()
    .trim()
    .min(5, "Keperluan minimal 5 huruf.")
    .max(120, "Keperluan maksimal 120 huruf."),
  tanggal: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid."),
  mulai: z.string().regex(/^\d{2}:\d{2}$/, "Format jam tidak valid."),
  selesai: z.string().regex(/^\d{2}:\d{2}$/, "Format jam tidak valid."),
  jumlah_orang: z.coerce.number().int().positive("Jumlah orang harus lebih dari 0."),
});

export type PeminjamanInput = z.infer<typeof peminjamanSchema>;
