<script setup lang="ts">
import { reactive, ref } from 'vue'

defineOptions({ name: 'HalamanBeranda' })

type Status = 'Pelajar SMA' | 'Mahasiswa'

const daftarStatus: Status[] = ['Pelajar SMA', 'Mahasiswa']

const ikonTambah = 'M12 5v14M5 12h14'
const ikonPengguna = 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0'
const ikonTutup = 'M6 6l12 12M18 6 6 18'
const ikonLonceng = 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4'
const ikonDompet =
  'M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6M16 14h.01'

const modalRef = ref<HTMLDialogElement | null>(null)

const form = reactive<{ nama: string; status: Status | '' }>({
  nama: '',
  status: '',
})

function bukaModal(): void {
  Object.assign(form, { nama: '', status: '' })
  modalRef.value?.showModal()
}

function tutupModal(): void {
  modalRef.value?.close()
}

function pilihStatus(status: Status): void {
  // Klik ulang membatalkan pilihan karena status bersifat opsional
  form.status = form.status === status ? '' : status
}

function simpanProfil(): void {
  // TODO: sambungkan ke backend nanti
}

function aturPengingat(): void {
  // TODO: sambungkan ke backend nanti
}
</script>

<template>
  <div class="min-h-screen bg-[#F8FAFC] font-['Poppins',sans-serif] text-[#0F172A]">
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <div class="flex items-center gap-3">
          <img src="/logo-moving.svg" alt="Logo MOVING" class="h-12 w-auto object-contain" />
          <div>
            <p class="text-2xl font-bold leading-tight tracking-wide text-[#2196F3]">MOVING</p>
            <p class="text-xs text-[#64748B]">Money and Saving</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <p class="flex items-center gap-2 text-sm text-[#64748B]">
            <span
              class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path :d="ikonPengguna" />
              </svg>
            </span>
            Belum ada profil
          </p>
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-[#2196F3] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1976D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2196F3]"
            @click="bukaModal"
          >
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path :d="ikonTambah" />
            </svg>
            Tambah Profil
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto max-w-5xl space-y-8 px-6 py-10">
      <section class="rounded-2xl bg-gradient-to-br from-[#FDE68A] to-[#FACC15] p-6 sm:p-8">
        <h1 class="text-2xl font-semibold sm:text-3xl">Halo, selamat datang di MOVING</h1>
        <p class="mt-2 max-w-lg text-sm leading-relaxed text-slate-800">
          Pisahkan uang sesuai tujuanmu. Mulai dengan membuat profil, lalu atur tabunganmu dalam
          beberapa kantong.
        </p>

        <div
          class="mt-6 grid gap-6 rounded-2xl bg-white p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-center"
        >
          <dl>
            <dt class="text-sm text-[#64748B]">Total Tabungan</dt>
            <dd class="mt-1 text-4xl font-bold">Rp0</dd>
          </dl>
          <dl>
            <dt class="text-sm text-[#64748B]">Profil aktif</dt>
            <dd class="mt-1 font-semibold">Belum ada profil</dd>
          </dl>
          <button
            type="button"
            class="rounded-lg bg-[#2196F3] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1976D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2196F3]"
            @click="bukaModal"
          >
            Buat Profil
          </button>
        </div>
      </section>

      <div class="grid gap-6 md:grid-cols-[3fr_2fr]">
        <section aria-labelledby="judul-kantong" class="flex flex-col">
          <h2 id="judul-kantong" class="mb-4 text-xl font-semibold">Kantong Tabungan Saya</h2>
          <div
            class="flex flex-1 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center"
          >
            <span
              class="flex h-14 w-14 items-center justify-center rounded-full bg-[#FEF3C7] text-[#F59E0B]"
            >
              <svg
                class="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="ikonDompet" />
              </svg>
            </span>
            <h3 class="mt-4 font-semibold">Belum ada kantong tabungan</h3>
            <p class="mt-1 max-w-sm text-sm text-[#64748B]">
              Kantong membantumu memisahkan uang untuk setiap tujuan.
            </p>
            <button
              type="button"
              disabled
              aria-describedby="info-kantong"
              class="mt-5 inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-500"
            >
              <svg
                class="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                aria-hidden="true"
              >
                <path :d="ikonTambah" />
              </svg>
              Buat Kantong
            </button>
            <p id="info-kantong" class="mt-2 text-xs text-[#64748B]">
              Buat profil terlebih dahulu untuk mulai menambah kantong.
            </p>
          </div>
        </section>

        <section aria-labelledby="judul-pengingat" class="flex flex-col">
          <h2 id="judul-pengingat" class="mb-4 text-xl font-semibold">Pengingat Menabung</h2>
          <div
            class="flex flex-1 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center"
          >
            <span
              class="flex h-14 w-14 items-center justify-center rounded-full bg-[#FEF3C7] text-[#F59E0B]"
            >
              <svg
                class="h-7 w-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path :d="ikonLonceng" />
              </svg>
            </span>
            <h3 class="mt-4 font-semibold">Belum ada pengingat</h3>
            <p class="mt-1 text-sm text-[#64748B]">
              Kamu belum mengatur jadwal pengingat harian, mingguan, atau bulanan.
            </p>
            <button
              type="button"
              class="mt-5 rounded-lg border border-[#2196F3] px-5 py-2.5 text-sm font-semibold text-[#1976D2] hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2196F3]"
              @click="aturPengingat"
            >
              Atur Pengingat
            </button>
          </div>
        </section>
      </div>
    </main>

    <dialog
      ref="modalRef"
      aria-labelledby="judul-modal"
      class="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 text-[#0F172A] backdrop:bg-slate-900/50"
      @click.self="tutupModal"
    >
      <form class="p-6" @submit.prevent="simpanProfil">
        <div class="flex items-start justify-between gap-4">
          <div>
            <h2 id="judul-modal" class="text-xl font-semibold text-[#2196F3]">Tambah Profil</h2>
            <p class="mt-1 text-sm text-[#64748B]">Profil ini dipakai sebagai akunmu di MOVING.</p>
          </div>
          <button
            type="button"
            class="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100"
            aria-label="Tutup"
            @click="tutupModal"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path :d="ikonTutup" />
            </svg>
          </button>
        </div>

        <label class="mt-6 block text-sm font-medium">
          Nama Pengguna
          <input
            v-model.trim="form.nama"
            type="text"
            required
            autofocus
            autocomplete="name"
            placeholder="Masukkan nama panggilan atau nama lengkap"
            class="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20"
          />
        </label>

        <fieldset class="mt-4">
          <legend class="mb-2 text-sm font-medium">Status (opsional)</legend>
          <div class="grid grid-cols-2 gap-3">
            <button
              v-for="status in daftarStatus"
              :key="status"
              type="button"
              :aria-pressed="form.status === status"
              class="rounded-lg border px-3 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#2196F3]"
              :class="
                form.status === status
                  ? 'border-[#2196F3] bg-blue-50 text-[#1976D2]'
                  : 'border-slate-200 hover:bg-slate-50'
              "
              @click="pilihStatus(status)"
            >
              {{ status }}
            </button>
          </div>
        </fieldset>

        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            class="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold hover:bg-slate-50"
            @click="tutupModal"
          >
            Batal
          </button>
          <button
            type="submit"
            class="rounded-lg bg-[#2196F3] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1976D2]"
          >
            Simpan Profil
          </button>
        </div>
      </form>
    </dialog>
  </div>
</template>
