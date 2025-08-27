<script setup lang="ts">
import { ref } from 'vue'
import { createOrder, payOrder } from '@/api/orders'
import { useCart } from '@/stores/cart'
import { useRouter } from 'vue-router'

const cart = useCart()
const router = useRouter()
const tableId = ref(1)
const method = ref(0)

async function checkout() {
  const order = await createOrder({
    tableId: tableId.value,
    items: cart.items.map(i => ({ menuItemId: i.menuItemId, qty: i.qty, note: i.note }))
  })
  await payOrder(order.id, { method: method.value, amount: cart.total })
  cart.clear()
  router.push(`/client/order/${order.id}`)
}
</script>

<template>
  <div>
    <h1>Checkout</h1>
    <label>Mesa: <input type="number" v-model="tableId" min="1" /></label>
    <label>Método:
      <select v-model="method">
        <option :value="0">Pix</option>
        <option :value="1">Crédito</option>
        <option :value="2">Débito</option>
      </select>
    </label>
    <p>Total: R$ {{ useCart().total.toFixed(2) }}</p>
    <button @click="checkout">Pagar</button>
  </div>
</template>
