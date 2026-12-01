import { z } from "zod";

export const ruangSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(3, "Nama ruang minimal 3 huruf.")
    .max(40, "Nama ruang maksimal 40 huruf."),
  jenis: z.enum(["lab", "kelas", "aula"], { message: "Jenis harus lab, kelas, atau aula." }),
  kapasitas: z.coerce.number().int().positive("Kapasitas harus lebih dari 0."),
  lokasi: z.string().trim().min(1, "Lokasi wajib diisi."),
  aktif: z.coerce.boolean().optional().default(true),
});

export type RuangInput = z.infer<typeof ruangSchema>;
