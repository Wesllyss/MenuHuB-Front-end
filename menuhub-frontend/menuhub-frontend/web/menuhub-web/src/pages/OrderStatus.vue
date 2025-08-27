<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { http } from '@/api/http'
import { useRoute } from 'vue-router'

const route = useRoute()
const order = ref<any>(null)

onMounted(async () => {
  const id = Number(route.params.id)
  const { data } = await http.get(`/orders/${id}`)
  order.value = data
})
</script>

<template>
  <div>
    <h1>Pedido #{{ order?.id }}</h1>
    <p>Status: {{ order?.status }}</p>
    <ul>
      <li v-for="it in order?.items" :key="it.id">{{ it.name }} x {{ it.qty }}</li>
    </ul>
  </div>
</template>
