export interface formatBalasanPekerjaWeb
{
  type    : string
  result? : unknown
}

export type formatBicaraKePekerjaWeb =
(
  message : string,
  args?   : Record<string, unknown>
) => Promise<formatBalasanPekerjaWeb>

export function bicaraKePekerjaWeb
(
  config :
  {
    onready : ( promiser: formatBicaraKePekerjaWeb ) => void
  }
): void
