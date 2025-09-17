<script setup lang="ts">

const props = defineProps<{
  recipeId: number
}>()

const config = useRuntimeConfig()

const loading = ref(true);
const height = ref('250px');
const iFrameUrl = ref('')

const recipeId = toRef(props, 'recipeId')
watch(recipeId, async () => {
  loading.value = true;
  const { data} = await useFetch('/api/workato-jwt')
  const token = data.value;

  iFrameUrl.value = `${config.public.WK_HOST}/direct_link/embedded/recipes/${recipeId.value}/field_maps?workato_dl_token=${token}`
  height.value = '250px';

  loading.value = false;
}, {immediate: true});

onMounted(() => {
  window.addEventListener('message', receiveMessage);
})

onUnmounted(() => {
  window.addEventListener('message', receiveMessage);
})

function receiveMessage(event: any) {
  let data;
  if(typeof event.data !== 'object') {
    data = JSON.parse(event.data);
  } else {
    data = event.data;
  }

  switch (data.type) {
    case 'heightChange':
      height.value = data.payload.height + 'px';
      break;
    case 'error':
      console.log(data.payload.message);
  }
}
</script>

<template>
  <div v-if="iFrameUrl && !loading" class="bg-white">
    <iframe :src="iFrameUrl" class="w-100" :style="{height: height}"></iframe>
  </div>
  <div v-else>
    <PageSpinner />
  </div>
</template>
