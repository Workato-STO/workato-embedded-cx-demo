<script setup>
  import logoUrl from '../assets/logo2.png'
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark" style="background-color: #1d1c1d;">
    <div class="container">
      <a class="navbar-brand logo" href="/" >
        <img :src="logoUrl" width="60" alt="">
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNavDropdown">
        <ul class="navbar-nav">
          <li class="nav-item">
            <NuxtLink class="nav-link"  to="/">Home</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink class="nav-link" to="/library">Library</NuxtLink>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="javascript:void(0)" id="navbarDropdownMenuLink" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
              Integrations
            </a>
            <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
              <NuxtLink class="dropdown-item nav-font" to="/integration/recipes">Fully Embedded</NuxtLink>
              <NuxtLink class="dropdown-item nav-font" to="/connections">Connections</NuxtLink>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
  .logo {
    display: flex;
    align-items: center;
  }
</style>