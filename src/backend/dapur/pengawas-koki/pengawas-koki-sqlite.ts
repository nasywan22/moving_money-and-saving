import { belUntukKokiSqlite } from "../koki_sqlite/munculin-koki-sqlite";

function pemberitahuan_koki_melakukan_kesalahan_fatal(error: ErrorEvent) : void
{
  belUntukKokiSqlite.postMessage({
    type      : "Kesahalan fatal",
    penyebab  : "Ngga tau :D",
    message   : error.message
  })
}

function pemberitahuan_koki_meninggal(meninggal: PromiseRejectionEvent) : void
{
  belUntukKokiSqlite.postMessage({
    type      : "Kesahalan fatal",
    penyebab  : "Ngga tau :D",
    message   : meninggal.reason
  })
}

// MEMPERHATIKAN KALAU KOKI MELAKUKAN KESALAHAN FATAL
belUntukKokiSqlite.addEventListener('error', pemberitahuan_koki_melakukan_kesalahan_fatal);

// MEMPERHATIKAN KALAU KOKI TIBA-TIBA MATI
belUntukKokiSqlite.addEventListener('unhandledrejection', pemberitahuan_koki_meninggal);
