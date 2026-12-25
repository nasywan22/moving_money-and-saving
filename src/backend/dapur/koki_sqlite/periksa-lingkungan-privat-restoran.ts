export async function cek_apakah_ada_lahan_gudang() : Promise<void>
{
  try {
    await navigator.storage.getDirectory();
  } catch (error) {
    console.error(error);
  }
}
