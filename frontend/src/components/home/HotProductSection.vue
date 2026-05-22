<template>
  <div class="hot-product-section">
    <div class="section-header">
      <h2 class="section-title">🔥 热门农产品</h2>
      <router-link to="/mall" class="view-more">查看全部 →</router-link>
    </div>
    <div class="product-grid" v-if="products.length > 0">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
    <EmptyState v-else title="暂无商品" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProducts } from '../../api/localProducts.js'
import ProductCard from '../product/ProductCard.vue'
import EmptyState from '../common/EmptyState.vue'

const products = ref([])

onMounted(async () => {
  const res = await getProducts({ status: 'on' })
  if (res.code === 0) {
    products.value = res.data.sort((a, b) => b.sales - a.sales).slice(0, 8)
  }
})
</script>

<style scoped>
.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.view-more {
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
}

.view-more:hover {
  color: var(--color-primary);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

@media (max-width: 1024px) {
  .product-grid { grid-template-columns: repeat(3, 1fr); }
}

@media (max-width: 768px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
