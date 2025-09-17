<script setup lang="ts">
import {PROVIDERS} from "~/data/providers";
import bitmapImg from '../../assets/bitmap.svg';
import type {Connection, Recipe} from "~/types/types";
import {Modal} from "bootstrap";
const { $bootstrap } = useNuxtApp();

const route = useRoute()

const name: string = route.params.name as string;

const provider = PROVIDERS.find(item => item.name === name);

const connection = ref<Connection | undefined>();
const recipeForDataMapper = ref<Recipe | undefined>()
const recipes = ref<Recipe[]>([]);
const error = ref<string | null>(null);
const loadingRecipes = ref(true);

let connectionModal: Modal | null = null;
let dataMapperModal: Modal | null = null;

onMounted(async () => {
  await getConnection();
  await getRecipes();

  connectionModal = new $bootstrap.Modal(document.getElementById("connectionModalId")!);
  dataMapperModal = new $bootstrap.Modal(document.getElementById("dataMapperModalId")!);
});

function openConnectionModal() {
  connectionModal?.show();
}

function openDataMapperWidget(recipe: Recipe) {
  recipeForDataMapper.value = recipe;
  dataMapperModal?.show();
}

async function getConnection() {
  try {
    const {data} = await useFetch<Array<Connection>>('/api/connections');

    if (data.value) {
      connection.value = data.value.find(item => item.provider.toLowerCase() === name.toLowerCase());
    }
  }
  catch (err) {
    error.value = (err as Error).message;
  }
}

async function getRecipes() {
  loadingRecipes.value = true;

  try {
    const {data} = await useFetch<Array<Recipe>>('/api/recipes');

      if (data.value) {
      recipes.value = data.value.filter(recipe => recipe.applications.includes(name.toLowerCase()));
    }
  }
  catch (err) {
    error.value = (err as Error).message;
  }
  finally {
    loadingRecipes.value = false;
  }
}
</script>

<template>
  <div class="container my-5">
    <div v-if="provider">
      <div class="row">
        <div class="col-1">
          <img v-bind:src="provider.img" :alt="provider.name" class="w-100"/>
        </div>
        <div class="col-9 d-flex align-items-center">
          <h1>{{provider.name}}</h1>
        </div>
      </div>
      <div class="row">
        <h5 class="col-12 mt-5">
          Connect IDEA with {{provider.name}}
        </h5>
      </div>
      <div class="row ConnectorViewContentRow1">
        <div class="col-12 ConnectorViewContent1">
          Customize your automations between {{provider.name}} and IDEA to meet your specific needs.
        </div>
        <div class="col-12">
          Turn on quick syncs below to get started or build your own syncs from scratch.
        </div>
      </div>
      <hr class="my-4" />

      <div class="row">
        <div class="col-8">
          <h5>Quick-activate {{provider.name}} syncs</h5>
          <p>Jumpstart your automations with these pre-built syncs.</p>
        </div>
        <div class="col-4">
          <div class="text-end" v-if="connection">
            <button class="btn" :class="{
              'btn-outline-primary': connection.authorization_status !== 'success',
              'btn-outline-success': connection.authorization_status === 'success',
            }" @click="openConnectionModal()">
                {{connection.authorization_status !== 'success' ? 'Connect' : 'Connected'}} to {{provider.name}}
            </button>
          </div>
        </div>
      </div>

      <div class="py-4">
        <div v-if="!loadingRecipes">
          <div v-if="recipes.length">
            <div v-for="recipe of recipes" class="card mb-3">
              <div class="card-body my-2">
                <div class="d-flex align-items-center">
                  <div class="flex-grow-1">
                    <h5 class="card-title" style="margin-bottom: 0">
                      <img :src="provider.img"  :alt="provider.name" class="rounded me-2" style="width: 32px;">
                      <span class="align-middle">{{recipe.name}}</span>
                    </h5>
                  </div>
                  <div class="ps-3">
                    <button class="btn btn-primary" @click="openDataMapperWidget(recipe)">Configure</button>
                  </div>
                </div>
                <p class="card-text text-secondary mt-1">{{recipe.description}}</p>
              </div>
            </div>
          </div>
          <div v-else>
            Can't find any recipes for {{provider.name}}
          </div>
        </div>
        <div v-else>
          <PageSpinner />
        </div>
      </div>


      <div id="connectionModalId" class="modal modal-lg" tabindex="-1">
        <div v-if="connection" class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">{{connection.name}}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" data-bs-target="#connectionModalId" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <ConnectionWidget :connection-id="connection.id"></ConnectionWidget>
            </div>
          </div>
        </div>
      </div>

      <div id="dataMapperModalId" class="modal modal-lg" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Set field configuration</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" data-bs-target="#dataMapperModalId" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <DataMapperWidget v-if="recipeForDataMapper" :recipe-id="recipeForDataMapper.id"></DataMapperWidget>
            </div>
          </div>
        </div>
      </div>



      <div class="banner">
        <div class="card mt-5">
          <div class="card-body">
            <div class="d-flex">
              <div class="mt-4 flex-grow-1">
                <h5 class="card-title">Don’t find what you’re looking for?</h5>
                <p class="card-text"> If you can’t find a suitable sync, build your own or view more syncs by other IDEA ERP users.</p>
                <a href="/integration/recipes/new" type="button" class="btn btn-primary"
                >Start Building</a>
                <a :href="'/integration/browse/recipes?q=app:' + provider.name" class="btn btn-secondary"
                >View {{provider.name}} recipes</a>
              </div>
              <div class="ps-2">
                <img :src="bitmapImg" alt="bitmap" class="card__image" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else>
      <h1>Provider not found.</h1>
    </div>
  </div>
</template>

<style scoped>

.banner .card {
  border-top: 4px solid #3f227c;
}

.banner .card__image {
  width: 300px;
}

.banner .btn + .btn {
  margin-left: 12px;
}

.btn-primary, .btn-primary:hover, .btn-primary:active, .btn-primary:visited {
    background-color: #3f227c !important;
    border-color: #3f227c !important;
}
</style>