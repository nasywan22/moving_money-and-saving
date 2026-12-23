// FUNGSI MUNCULIN KOKI
import { munculin_koki } from "./menggunakan_koki/koki_sqlite/munculin-koki-sqlite";

// IMPORT FUNGSI PEMASANGAN TELINGA PADA KEDUA PEKERJA
import { pasang_telinga_kasir } from "./menggunakan_kasir/kasir_sqlite/telinga-kasir-dengar-panggilan-koki";
import { pasang_telinga_koki } from "./menggunakan_koki/koki_sqlite/telinga-koki-dengar-panggilan-kasir";

// IMOPRT FUNGSI LINGKUNGAN SQLITE3
import { siapin_peralatan_gudang, peralatan_sqlite3 } from "./menggunakan_koki/koki_sqlite/siapin-peralatan-sqlite";
import { cek_apakah_ada_lahan_gudang } from "./menggunakan_koki/koki_sqlite/periksa-lingkungan-privat-restoran";

export function siapkan_para_pekerja()
{
  siapin_peralatan_gudang();

  cek_apakah_ada_lahan_gudang();

  // MUNCULIN KOKI
  const koki: Worker = munculin_koki();

  // PASANG TELINGA PADA KOKI DAN KASIR
  pasang_telinga_kasir(koki);
  pasang_telinga_koki();
}
