import { createRouter, createWebHistory } from 'vue-router'
import ClientMenu from '@/pages/ClientMenu.vue'
import Cart from '@/pages/Cart.vue'
import Checkout from '@/pages/Checkout.vue'
import OrderStatus from '@/pages/OrderStatus.vue'
import AdminLogin from '@/pages/admin/AdminLogin.vue'
import AdminDashboard from '@/pages/admin/AdminDashboard.vue'

const routes = [
  { path: '/', redirect: '/client/menu' },
  { path: '/client/menu', component: ClientMenu },
  { path: '/client/cart', component: Cart },
  { path: '/client/checkout', component: Checkout },
  { path: '/client/order/:id', component: OrderStatus, props: true },
  { path: '/admin', component: AdminLogin },
  { path: '/admin/dashboard', component: AdminDashboard, meta: { requiresAuth: true } }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, _from, next) => {
  if (to.meta.requiresAuth && !localStorage.getItem('adm_token')) {
    return next('/admin')
  }
  next()
})

export default router
