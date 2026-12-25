export let koki: Worker;
export const belUntukKokiSqlite = self;

export function munculin_koki() : void
{
  koki = new Worker
  (
      new URL('./munculin-koki-sqlite.ts', import.meta.url),
      { type: 'module' }
  )
}
