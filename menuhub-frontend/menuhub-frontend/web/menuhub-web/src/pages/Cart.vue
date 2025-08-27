<script setup lang="ts">
import { useCart } from '@/stores/cart'
import { useRouter } from 'vue-router'
const cart = useCart()
const router = useRouter()
</script>

<template>
  <div>
    <h1>Carrinho</h1>
    <ul>
      <li v-for="it in cart.items" :key="it.menuItemId">{{ it.name }} x {{ it.qty }} — R$ {{ (it.price * it.qty).toFixed(2) }}</li>
    </ul>
    <p><b>Total:</b> R$ {{ cart.total.toFixed(2) }}</p>
    <button @click="router.push('/client/checkout')">Ir para pagamento</button>
  </div>
</template>
