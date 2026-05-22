<template>
  <div class="mall-view">
    <div class="page-container">
      <!-- 搜索和筛选 -->
      <div class="filter-bar">
        <div class="search-bar">
          <input
            v-model="keyword"
            class="search-input"
            placeholder="搜索农产品、产地..."
            @keyup.enter="loadData"
          />
          <button class="btn btn-primary btn-sm" @click="loadData">搜索</button>
        </div>
      </div>

      <!-- 分类标签 -->
      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="cat-tab"
          :class="{ active: currentCategory === cat.key }"
          @click="switchCategory(cat.key)"
        >
          {{ cat.name }}
        </button>
      </div>

      <!-- 产业链筛选 -->
      <div class="chain-filter" v-if="currentCategory === 'all'">
        <button
          class="chain-tab"
          :class="{ active: !currentChainId }"
          @click="switchChain(null)"
        >全部产业链</button>
        <button
          v-for="chain in chains"
          :key="chain.id"
          class="chain-tab"
          :class="{ active: currentChainId === chain.id }"
          @click="switchChain(chain.id)"
        >{{ chain.icon }} {{ chain.name }}</button>
      </div>

      <!-- 商品列表 -->
      <div class="mt-16">
        <div v-if="products.length > 0" class="product-grid">
          <ProductCard v-for="p in products" :key="p.id" :product="p" />
        </div>
        <EmptyState v-else title="暂无符合条件的商品" description="试试其他分类或关键词吧">
          <template #action>
            <button class="btn btn-outline btn-sm" @click="resetFilter">重置筛选</button>
          </template>
        </EmptyState>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProducts } from '../api/localProducts.js'
import ProductCard from '../components/product/ProductCard.vue'
import EmptyState from '../components/common/EmptyState.vue'

const route = useRoute()

const categories = [
  { key: 'all', name: '全部' },
  { key: 'seed', name: '源头农资' },
  { key: 'fresh', name: '田间生鲜' },
  { key: 'primary', name: '初加工' },
  { key: 'deep', name: '深加工' },
  { key: 'peripheral', name: '配套周边' },
  { key: 'combo', name: '组合套餐' }
]

const chains = [
  { id: 'chain-potato', name: '土豆产业链', icon: '🥔' },
  { id: 'chain-apple', name: '苹果产业链', icon: '🍎' },
  { id: 'chain-corn', name: '甜玉米产业链', icon: '🌽' }
]

const keyword = ref('')
const currentCategory = ref('all')
const currentChainId = ref(null)
const products = ref([])

onMounted(() => {
  if (route.query.keyword) keyword.value = route.query.keyword
  if (route.query.chainId) currentChainId.value = route.query.chainId
  loadData()
})

watch(() => route.query, () => {
  if (route.query.keyword) keyword.value = route.query.keyword
  if (route.query.chainId) currentChainId.value = route.query.chainId
  loadData()
})

async function loadData() {
  const params = { status: 'on' }
  if (currentCategory.value !== 'all') params.category = currentCategory.value
  if (currentChainId.value) params.chainId = currentChainId.value
  if (keyword.value.trim()) params.keyword = keyword.value.trim()
  const res = await getProducts(params)
  if (res.code === 0) products.value = res.data
}

function switchCategory(key) {
  currentCategory.value = key
  loadData()
}

function switchChain(chainId) {
  currentChainId.value = chainId
  loadData()
}

function resetFilter() {
  keyword.value = ''
  currentCategory.value = 'all'
  currentChainId.value = null
  loadData()
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.search-bar {
  display: flex;
  gap: 8px;
  flex: 1;
}

.search-input {
  flex: 1;
  padding: 10px 16px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-small);
  font-size: 14px;
  background: var(--color-card);
}

.search-input:focus {
  border-color: var(--color-primary);
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cat-tab {
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-muted);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.cat-tab:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.cat-tab.active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.chain-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.chain-tab {
  padding: 5px 14px;
  border-radius: 16px;
  font-size: 12px;
  color: var(--color-text-muted);
  background: var(--color-bg-soft);
  transition: all var(--transition-fast);
}

.chain-tab:hover {
  color: var(--color-secondary);
}

.chain-tab.active {
  background: rgba(255, 122, 26, 0.1);
  color: var(--color-secondary);
  font-weight: 600;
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
