import type { formatBalasanPekerjaWeb } from "@sqlite.org/sqlite-wasm";

function lakukan_sesuatu_ketika_ada_panggilan_dari_kasir(event: MessageEvent<formatBalasanPekerjaWeb>) : void
{
  console.log("Pesan dari kasir: ", event.data.result);
}

export function pasang_telinga_koki()
{
  self.onmessage = lakukan_sesuatu_ketika_ada_panggilan_dari_kasir;
}
