<script setup>
  if (process.client) {
    Workato.configure({
      embeddingUrlPrefix: '/integration'
    });
  }
  import './assets/sass/style.scss'
  import FileUploader from '~/components/FileUploader.vue'
</script>

<template>
  <AppHeader />

  <main class="main">
    <NuxtPage />
  </main>
</template>

<style>
  body {
    background: #f7f9fa;
  }
  custom-font {
    font-family: poppins;
  }
</style>
