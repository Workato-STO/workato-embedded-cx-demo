<script setup lang="ts">

const props = defineProps<{
  connectionId: number
}>()

const config = useRuntimeConfig()

const loading = ref(true);
const height = ref('250px');
const iFrameUrl = ref('')

const connectionId = toRef(props, 'connectionId')
watch(connectionId, async () => {
  loading.value = true;
  const { data} = await useFetch('/api/workato-jwt')
  const token = data.value;

  console.log('$$$$$$$$$ token:', token);
  console.log('$$$$$$$$$ connectionId:', connectionId.value);
  

  iFrameUrl.value = `${config.public.WK_HOST}/direct_link/embedded/connections/${connectionId.value}?workato_dl_token=${token}`
  console.log('$$$$$$$$$ iFrameUrl.value:', iFrameUrl.value);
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
    case 'connectionStatusChange':
      // this.hideIframe = false;
      // this.isConnected = data.payload.connected;
      break;
    case 'error':
      console.log(data.payload.message);
  }
}
</script>

<template>
  <div v-if="iFrameUrl && !loading" class="border rounded bg-white p-3">
    <iframe :src="iFrameUrl" class="w-100" :style="{height: height}"></iframe>
  </div>
  <div v-else>
    <PageSpinner />
  </div>
</template>
