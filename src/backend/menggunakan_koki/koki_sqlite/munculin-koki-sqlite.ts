export function munculin_koki() : Worker
{
  return new Worker
  (
      new URL('./telinga-koki-dengar-panggilan-kasir.ts', import.meta.url),
      { type: 'module' }
  )
}
