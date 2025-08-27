<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getMenu, type MenuResponse } from '@/api/menu'
import { useCart } from '@/stores/cart'

const menu = ref<MenuResponse | null>(null)
const cart = useCart()

onMounted(async () => {
  menu.value = await getMenu(1)
})
</script>

<template>
  <div>
    <h1>{{ menu?.restaurantName }}</h1>
    <div v-for="cat in menu?.categories" :key="cat.id">
      <h2>{{ cat.name }}</h2>
      <ul>
        <li v-for="it in cat.items" :key="it.id">
          <b>{{ it.name }}</b> — R$ {{ it.price.toFixed(2) }}
          <button @click="cart.add({ menuItemId: it.id, name: it.name, price: it.price, qty: 1 })">Adicionar</button>
        </li>
      </ul>
    </div>
  </div>
</template>
