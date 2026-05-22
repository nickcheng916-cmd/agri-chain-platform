import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as cartApi from '../api/localCart.js'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const summary = ref({ totalQuantity: 0, totalPrice: 0, chainIds: [] })

  async function loadCart() {
    const res = await cartApi.getCart()
    if (res.code === 0) items.value = res.data
    await loadSummary()
  }

  async function loadSummary() {
    const res = await cartApi.getCartSummary()
    if (res.code === 0) {
      summary.value = {
        totalQuantity: res.data.totalQuantity,
        totalPrice: res.data.totalPrice,
        chainIds: res.data.chainIds
      }
    }
  }

  async function add(productId, quantity = 1) {
    const res = await cartApi.addToCart(productId, quantity)
    if (res.code === 0) await loadCart()
    return res
  }

  async function update(productId, quantity) {
    const res = await cartApi.updateCartItem(productId, quantity)
    if (res.code === 0) await loadCart()
    return res
  }

  async function remove(productId) {
    const res = await cartApi.removeFromCart(productId)
    if (res.code === 0) await loadCart()
    return res
  }

  async function clear() {
    await cartApi.clearCart()
    items.value = []
    summary.value = { totalQuantity: 0, totalPrice: 0, chainIds: [] }
  }

  return { items, summary, loadCart, add, update, remove, clear }
})
