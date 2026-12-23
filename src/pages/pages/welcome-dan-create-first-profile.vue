<script setup lang="ts">
import '/src/core.css'
</script>

<template>
  <main class="welcome">
    <section class="content">
      <div class="text">
        <h1 class="title">Moving</h1>
        <p class="desc">
          Solusi web pencatatan keuangan ringan berbasis multi-kantong dan pengingat otomatis untuk membantu pelajar dan mahasiswa mengelola anggaran secara disiplin.
          </p>

          <router-link to="/moving_money-and-saving/index.html" class="btn">
            Buat Profil Tabungan
            <span>→</span>
          </router-link>
        </div>

        <div class="image">
          <img src="/images/moving-logo.png" alt="Logo Movinf">
        </div>
        </section>
  </main>
</template>
