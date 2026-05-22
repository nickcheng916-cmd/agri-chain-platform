<template>
  <div class="product-card" @click="$router.push('/product/' + product.id)">
    <div class="card-image">
      <img :src="product.cover" :alt="product.title" @error="onImgError" />
      <span v-if="product.chainName" class="tag-chain">{{ product.chainName }}</span>
      <span v-if="product.originalPrice > product.price" class="tag-discount">
        {{ Math.round((1 - product.price / product.originalPrice) * 100) }}%OFF
      </span>
    </div>
    <div class="card-info">
      <div class="product-title">{{ product.title }}</div>
      <div class="product-origin">📍 {{ product.origin }}</div>
      <div class="card-tags" v-if="product.tags && product.tags.length">
        <span v-for="tag in product.tags.slice(0, 3)" :key="tag" class="tag tag-primary">{{ tag }}</span>
      </div>
      <div class="product-price-row mt-8">
        <div>
          <span class="price-current"><span class="yen">¥</span>{{ product.price }}</span>
          <span v-if="product.originalPrice > product.price" class="price-original ml-8">¥{{ product.originalPrice }}</span>
        </div>
        <button
          class="btn-add-cart"
          :disabled="product.stock <= 0"
          @click.stop="handleAddCart"
          :title="product.stock <= 0 ? '已售罄' : '加入购物车'"
        >+</button>
      </div>
      <div class="product-sales mt-8">已售 {{ product.sales }} 件</div>
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'
import { useCartStore } from '../../stores/cartStore.js'

const props = defineProps({
  product: { type: Object, required: true }
})

const toast = inject('toast')
const cartStore = useCartStore()

function onImgError(e) {
  e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff3df"/><text x="100" y="110" font-size="40" text-anchor="middle">📦</text></svg>')
}

async function handleAddCart() {
  const res = await cartStore.add(props.product.id)
  if (res.code === 0) {
    toast.show('已加入购物车', 'success')
  } else {
    toast.show(res.message, 'warning')
  }
}
</script>

<style scoped>
.tag-discount {
  position: absolute;
  top: 8px;
  right: 8px;
  background: var(--color-primary);
  color: #fff;
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 4px;
  font-weight: 600;
}
</style>
