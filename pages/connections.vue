<script setup lang="ts">
  import type {Connection} from "~/types/types";

  const connections = ref<Array<Connection>>([]);
  const loading = ref(true);
  const selectedConnection = ref<Connection | null>(null);

  console.log('$$$$$$$');
  
  const {data} = await useFetch<Array<Connection>>('/api/connections');

  if (data.value) {
    connections.value = data.value;

    selectConnection(connections.value[0])
  }
  loading.value = false;

  function selectConnection(connection: any) {
    selectedConnection.value = connection;
  }
</script>

<template>
  <div class="container my-5">
    <h2 class="my-4">Manage App Connections</h2>
    <hr/>
    <div v-if="!loading" class="row">
      <div class="col-4">

        <div class="list-group mr-1">
          <button v-for="connection in connections"
                  type="button"
                  class="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                  :class="{ active: selectedConnection === connection }"
                  @click="selectConnection(connection)"
                >
            {{ connection.name }}
          </button>
        </div>
      </div>


      <div  class="col-8">
        <ConnectionWidget v-if="selectedConnection" :connection-id="selectedConnection.id"></ConnectionWidget>
        <div v-else>Please select the connection</div>
      </div>

    </div>
    <div v-else>
      <PageSpinner />
    </div>
  </div>
</template>