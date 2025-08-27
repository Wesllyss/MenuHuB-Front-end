<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { connectOrdersHub, disconnectOrdersHub } from '@/realtime/ordersHub'

const restaurantId = 1
const newOrders = ref<any[]>([])
const statusChanges = ref<any[]>([])

onMounted(() => {
  connectOrdersHub(restaurantId, (o) => newOrders.value.unshift(o), (s) => statusChanges.value.unshift(s))
})

onBeforeUnmount(disconnectOrdersHub)
</script>

<template>
  <div>
    <h1>Pedidos em Tempo Real</h1>
    <h2>Novos pedidos</h2>
    <ul>
      <li v-for="o in newOrders" :key="o.id">Pedido #{{ o.id }} — Total R$ {{ o.total }}</li>
    </ul>

    <h2>Status alterados</h2>
    <ul>
      <li v-for="s in statusChanges" :key="s.id">Pedido #{{ s.id }} — {{ s.status }}</li>
    </ul>
  </div>
</template>
