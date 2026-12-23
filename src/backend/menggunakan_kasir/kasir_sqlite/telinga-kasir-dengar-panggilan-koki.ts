import type { formatBalasanPekerjaWeb } from "@sqlite.org/sqlite-wasm";

function lakukan_sesuatu_ketika_ada_panggilan_dari_koki(event: MessageEvent<formatBalasanPekerjaWeb>) : void
{
  console.log("Pesan dari koki: ", event.data.result);
}

function lakukan_sesuatu_ketika_ada_panggilan_ERROR_dari_koki(event: ErrorEvent) : void
{
  console.error(event.message, event.filename, event.lineno);
}

export function pasang_telinga_kasir(koki: Worker)
{
  koki.onmessage  = lakukan_sesuatu_ketika_ada_panggilan_dari_koki;
  koki.onerror    = lakukan_sesuatu_ketika_ada_panggilan_ERROR_dari_koki;
}
