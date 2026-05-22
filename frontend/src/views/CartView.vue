<template>
  <div class="cart-view">
    <div class="page-container">
      <h2 class="page-title">🛒 购物车</h2>

      <div v-if="cartStore.items.length > 0">
        <div class="cart-list">
          <CartItem v-for="item in cartStore.items" :key="item.productId" :item="item" />
        </div>
        <div class="mt-16">
          <CartSummary
            :totalQuantity="cartStore.summary.totalQuantity"
            :totalPrice="cartStore.summary.totalPrice"
            :chainIds="cartStore.summary.chainIds"
          />
        </div>
      </div>
      <EmptyState v-else title="购物车是空的" description="去商城逛逛吧">
        <template #action>
          <router-link to="/mall" class="btn btn-primary btn-sm">去逛逛</router-link>
        </template>
      </EmptyState>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCartStore } from '../stores/cartStore.js'
import CartItem from '../components/cart/CartItem.vue'
import CartSummary from '../components/cart/CartSummary.vue'
import EmptyState from '../components/common/EmptyState.vue'

const cartStore = useCartStore()

onMounted(() => {
  cartStore.loadCart()
})
</script>

<style scoped>
.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 20px;
}

.cart-list {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 0 16px;
  box-shadow: var(--shadow-card);
}
</style>
