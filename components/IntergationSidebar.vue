<template>
  <div class="list-group">
    <NuxtLink v-for="link of links" :to="link.href" class="list-group-item list-group-item-action" active-class="active">{{link.title}}</NuxtLink>
  </div>
</template>
<script setup lang="ts">
const links = [
  {
    href: '/integration/recipes',
    title: 'Projects'
  },
  {
    href: '/integration/dashboard/main',
    title: 'Dashboard'
  },
  {
    href: '/integration/connections',
    title: 'App connections'
  },
  {
    href: '/integration/lookup_tables',
    title: 'Lookup tables'
  },
  {
    href: '/integration/account_properties',
    title: 'Properties'
  },
  {
    href: '/integration/on_prem_groups',
    title: 'On-prem groups'
  },
]
</script>