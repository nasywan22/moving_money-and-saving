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
