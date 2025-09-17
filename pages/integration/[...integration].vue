<template>
  <div class="row ">
    <div class="col-2 pt-3 ps-4">
      <IntergationSidebar/>
    </div>
    <div class="col-10">
      <iframe v-if="iframeSrc" class="integration-iframe" :src="iframeSrc"></iframe>
    </div>
  </div>

</template>

<script setup>
const route = useRoute();
const router = useRouter();
const { data} = await useFetch('/api/workato-jwt');
const token = data.value;

const iframeSrc = getIframeSrc(route.fullPath, token);

onBeforeRouteUpdate(async(to, from, next) => {
  if (Workato.loaded) {
    Workato.navigateTo(Workato.extractWorkatoUrl(to.fullPath));
    next();
  } else {
    // Removing currently loading iframe
    this.updateIframeSrc(null);
    // Requesting a token and updating an iframe `src`
    this.updateIframeSrc(to.fullPath, await getToken());
    next();
  }
})

onUnmounted(() => {
  Workato.disableNavigationHandling();
})

onMounted(() => {
  Workato.handleNavigation({
    onWorkatoNavigation: ({embeddingUrl, urlReplaced, preventVendorUrlChange}) => {
      // Preventing URL change as it will be done by Vue in `$router.replace` and `$router.push` method calls below
      preventVendorUrlChange();

      if (urlReplaced) {
        router.replace(embeddingUrl);
      } else {
        router.push(embeddingUrl);
      }
    },
    onVendorNavigation(event) {
      if (event.reason === 'link') {
        // Preventing URL change as it will be done by Vue
        event.preventVendorUrlChange();
      }

      // Also preventing Workato URL change as it will be done in `beforeRouteUpdate` method after Vue
      // will change current URL
      event.preventWorkatoUrlChange();
    }
  });
})

function getIframeSrc(embeddingUrl, token) {
  return embeddingUrl ?
      Workato.generateIFrameUrl(token, Workato.extractWorkatoUrl(embeddingUrl)) :
      null;
}

</script>

<style lang="scss">
.integration-iframe {
  width: 100%;
  height: calc(100vh - 56px);
}
</style>
