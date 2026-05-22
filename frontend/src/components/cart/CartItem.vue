<template>
  <div class="cart-item" v-if="item.product">
    <div class="item-image">
      <router-link :to="'/product/' + item.product.id">
        <img :src="item.product.cover" :alt="item.product.title" @error="onImgError" />
      </router-link>
    </div>
    <div class="item-info">
      <router-link :to="'/product/' + item.product.id" class="item-title">
        {{ item.product.title }}
      </router-link>
      <div class="item-origin">{{ item.product.origin }}</div>
      <div class="item-bottom">
        <div class="item-price">¥{{ item.product.price }}</div>
        <div class="quantity-control">
          <button class="qty-btn" @click="changeQty(-1)" :disabled="item.quantity <= 1">−</button>
          <span class="qty-value">{{ item.quantity }}</span>
          <button class="qty-btn" @click="changeQty(1)" :disabled="item.quantity >= item.product.stock">+</button>
        </div>
      </div>
    </div>
    <div class="item-subtotal">
      <div class="subtotal-price">¥{{ (item.product.price * item.quantity).toFixed(2) }}</div>
      <button class="remove-btn" @click="handleRemove">删除</button>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import { useCartStore } from '../../stores/cartStore.js'

const props = defineProps({
  item: { type: Object, required: true }
})

const toast = inject('toast')
const cartStore = useCartStore()

function onImgError(e) {
  e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#fff3df"/><text x="40" y="45" font-size="24" text-anchor="middle">📦</text></svg>')
}

async function changeQty(delta) {
  const newQty = props.item.quantity + delta
  const res = await cartStore.update(props.item.productId, newQty)
  if (res.code !== 0) toast.show(res.message, 'warning')
}

async function handleRemove() {
  await cartStore.remove(props.item.productId)
  toast.show('已移除', 'success')
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--color-border-light);
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-bg-soft);
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.item-title:hover {
  color: var(--color-primary);
}

.item-origin {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 4px;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
}

.item-price {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-price);
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  overflow: hidden;
}

.qty-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: var(--color-text);
  background: var(--color-bg-soft);
  transition: background var(--transition-fast);
}

.qty-btn:hover:not(:disabled) {
  background: var(--color-border);
}

.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qty-value {
  width: 36px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}

.item-subtotal {
  text-align: right;
  flex-shrink: 0;
}

.subtotal-price {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.remove-btn {
  font-size: 12px;
  color: var(--color-text-light);
  transition: color var(--transition-fast);
}

.remove-btn:hover {
  color: var(--color-danger);
}
</style>
