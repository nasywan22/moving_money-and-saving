import siapkan_sqlite3 from '@sqlite.org/sqlite-wasm';

import type { Sqlite3Static as tipe_data_sqlite3            } from '@sqlite.org/sqlite-wasm';
import type { SAHPoolUtil   as tipe_data_beralatan_loker    } from '@sqlite.org/sqlite-wasm';

export let peralatan_sqlite3: tipe_data_sqlite3         | null = null;
export let peralatan_loker  : tipe_data_beralatan_loker | null = null;

async function siapin_peralatan_sqlite3() : Promise<void>
{
  try {
    peralatan_sqlite3 = await siapkan_sqlite3();
  } catch (error) {
    console.error(error);
  }
}

async function siapin_peralatan_loker() : Promise<void>
{
  if ( peralatan_sqlite3 === null )
    throw new Error('Peralatan sqlite3 belum siap. Harus disiapkan ulang.');

  try {
    peralatan_loker = await peralatan_sqlite3.installOpfsSAHPoolVfs
    (
      {
        preserveOnInitFailure : true  ,
        clearOnInit           : false ,
        initialCapacity       : 6     ,
      }
    )
  } catch (error) {
    console.error(error);
  }
}

export function siapin_peralatan_gudang() : void
{
  siapin_peralatan_sqlite3  ();
  siapin_peralatan_loker    ();
}
