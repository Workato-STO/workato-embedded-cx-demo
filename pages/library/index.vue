<script setup lang="ts">
import type {GroupWithProviders} from "~/types/types";
import {PROVIDERS} from "~/data/providers";

const groups: Array<GroupWithProviders> = [];

PROVIDERS.forEach(provider => {
  const group = groups.find(item => item.groupName === provider.groupName);
  if (group) {
    group.providers.push(provider)
  } else {
    groups.push({
      groupName: provider.groupName,
      providers: [provider]
    })
  }
})
</script>

<template>
  <div class="container my-5">
    <div v-for="(group, index) in groups" :key="index" class="mb-5">
      <h4>{{group.groupName}}</h4>
      <hr>
      <div class="row">
        <div v-for="(provider, i) in group.providers" :key="i" class="col-4 mb-3">
          <RouterLink :to="'/library/' + provider.name" class="provider">
            <img v-bind:src="provider.img" :alt="provider.name" class="provider__image"/>
            <div class="provider__main">
              <div class="provider__name text-dark">
                {{provider.name}}
              </div>
              <div class="provider__description text-secondary">
                {{provider.desc}} {{provider.name}}
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style :scoped>

.provider {
  display: flex;
  text-decoration: none;
}

.provider:hover .provider__name {
  text-decoration: underline;
}

.provider__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.provider__image {
  height: 56px;
  width: 56px;
  margin-right: 10px;
}

.provider__name {
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}
</style>
