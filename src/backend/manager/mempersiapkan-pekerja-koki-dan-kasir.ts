// IMPORT PEKERJA
import { munculin_koki } from "../dapur/koki_sqlite/munculin-koki-sqlite";

// PERALATAN PEKERJA
import { pasang_telinga_kasir } from "../kasir/kasir_sqlite/telinga-kasir-dengar-panggilan-koki";
import { pasang_telinga_koki } from "../dapur/koki_sqlite/telinga-koki-dengar-panggilan-kasir";

// IMPORT PERALATAN GUDANG (SQLITE)
import { cek_apakah_ada_lahan_gudang } from "../dapur/koki_sqlite/periksa-lingkungan-privat-restoran";
import { siapin_peralatan_gudang } from "../dapur/koki_sqlite/siapin-peralatan-sqlite";

export function siapkan_para_pekerja()
{
  siapin_peralatan_gudang();

  cek_apakah_ada_lahan_gudang();

  munculin_koki();

  // PASANG TELINGA PADA KOKI DAN KASIR
  pasang_telinga_koki();
  pasang_telinga_kasir();
}
