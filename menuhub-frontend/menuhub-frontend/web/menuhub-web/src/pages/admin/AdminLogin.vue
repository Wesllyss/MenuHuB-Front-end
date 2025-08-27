<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
function login() {
  localStorage.setItem('adm_token', 'dev')
  router.push('/admin/dashboard')
}
</script>
<template>
  <div>
    <h1>Admin Login</h1>
    <button @click="login">Entrar</button>
  </div>
</template>
