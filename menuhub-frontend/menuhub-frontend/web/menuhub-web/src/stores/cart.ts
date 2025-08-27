import { defineStore } from 'pinia'

export type CartItem = { menuItemId: number; name: string; price: number; qty: number; note?: string }

export const useCart = defineStore('cart', {
  state: () => ({ items: [] as CartItem[] }),
  getters: {
    total: (s) => s.items.reduce((acc, it) => acc + it.price * it.qty, 0)
  },
  actions: {
    add(item: CartItem) {
      const idx = this.items.findIndex(i => i.menuItemId === item.menuItemId && i.note === item.note)
      if (idx >= 0) this.items[idx].qty += item.qty
      else this.items.push(item)
    },
    remove(menuItemId: number) {
      this.items = this.items.filter(i => i.menuItemId !== menuItemId)
    },
    clear() { this.items = [] }
  }
})
