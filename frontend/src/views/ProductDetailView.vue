<template>
  <div class="product-detail-view" v-if="product">
    <div class="page-container">
      <!-- 面包屑 -->
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>/</span>
        <router-link to="/mall">商城</router-link>
        <span>/</span>
        <span class="current">{{ product.title }}</span>
      </div>

      <div class="detail-layout">
        <!-- 左侧：商品信息 + 产业链节点 -->
        <div class="detail-main">
          <!-- 商品基本信息 -->
          <div class="detail-top">
            <div class="detail-image">
              <img :src="product.cover" :alt="product.title" @error="onImgError" />
            </div>
            <div class="detail-info">
              <div class="detail-tags" v-if="product.tags">
                <span v-for="tag in product.tags" :key="tag" class="tag tag-primary">{{ tag }}</span>
              </div>
              <h1 class="detail-title">{{ product.title }}</h1>
              <p class="detail-subtitle">{{ product.subtitle }}</p>
              <div class="detail-price-row">
                <span class="detail-price">¥{{ product.price }}</span>
                <span v-if="product.originalPrice > product.price" class="detail-original">¥{{ product.originalPrice }}</span>
                <span v-if="product.originalPrice > product.price" class="detail-discount">
                  省 ¥{{ (product.originalPrice - product.price).toFixed(2) }}
                </span>
              </div>
              <div class="detail-meta">
                <div class="meta-item"><span>产地</span>{{ product.origin }}</div>
                <div class="meta-item"><span>商户</span>{{ product.merchantName }}</div>
                <div class="meta-item"><span>销量</span>{{ product.sales }} 件</div>
                <div class="meta-item"><span>库存</span>{{ product.stock }} 件</div>
              </div>
              <div class="detail-meta">
                <div class="meta-item"><span>产业链</span>{{ product.chainName }}</div>
                <div class="meta-item"><span>节点</span>{{ product.categoryName }}</div>
              </div>
              <div class="detail-actions">
                <button
                  class="btn btn-outline btn-lg"
                  :disabled="product.stock <= 0"
                  @click="handleAddCart"
                >🛒 加入购物车</button>
                <button
                  class="btn btn-primary btn-lg"
                  :disabled="product.stock <= 0"
                  @click="handleBuyNow"
                >立即下单</button>
              </div>
              <div class="detail-tip" v-if="product.stock <= 0">
                该商品已售罄
              </div>
            </div>
          </div>

          <!-- 商品详情 -->
          <div class="detail-section">
            <h2 class="section-title">商品详情</h2>
            <div class="detail-description">
              <p>{{ product.description }}</p>
            </div>
          </div>

          <!-- 产业链优惠 -->
          <div class="detail-section">
            <h2 class="section-title">🎫 产业链联动优惠</h2>
            <ChainDiscountBox :coupon="chainCoupon" />
          </div>

          <!-- 六大产业链节点 -->
          <div class="detail-section chain-nodes-section">
            <h2 class="section-title">🔗 产业链全链路展示</h2>
            <p class="section-subtitle">从源头到终端，完整展示{{ product.chainName }}的六大环节</p>
            <div class="chain-nodes-list">
              <ChainNodeSidebar
                :nodes="chainNodes"
                :activeNodeId="product.chainNodeType ? chainNodes.find(n => n.type === product.chainNodeType)?.id : ''"
                @select-node="openNodeModal"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 同产业链商品推荐 -->
      <div class="detail-section mt-24" v-if="relatedProducts.length > 0">
        <h2 class="section-title">同产业链商品</h2>
        <div class="product-grid">
          <ProductCard v-for="p in relatedProducts" :key="p.id" :product="p" />
        </div>
      </div>
    </div>

    <!-- 产业链节点弹窗 -->
    <ChainNodeModal
      :node="selectedNode"
      :visible="showNodeModal"
      @close="showNodeModal = false"
    />
  </div>
  <div v-else class="page-container">
    <EmptyState title="商品不存在" icon="🔍">
      <template #action>
        <router-link to="/mall" class="btn btn-primary btn-sm">返回商城</router-link>
      </template>
    </EmptyState>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById, getProductsByChainId, getChainNodes } from '../api/localProducts.js'
import { getCoupons } from '../api/localCoupons.js'
import { useCartStore } from '../stores/cartStore.js'
import ProductCard from '../components/product/ProductCard.vue'
import ChainNodeSidebar from '../components/product/ChainNodeSidebar.vue'
import ChainNodeModal from '../components/product/ChainNodeModal.vue'
import ChainDiscountBox from '../components/product/ChainDiscountBox.vue'
import EmptyState from '../components/common/EmptyState.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const chainNodes = ref([])
const chainCoupon = ref(null)
const relatedProducts = ref([])
const selectedNode = ref(null)
const showNodeModal = ref(false)

onMounted(async () => {
  const id = route.params.id
  const res = await getProductById(id)
  if (res.code !== 0) return
  product.value = res.data

  // 加载产业链节点
  const nodeRes = await getChainNodes(res.data.chainId)
  if (nodeRes.code === 0) chainNodes.value = nodeRes.data

  // 加载产业链优惠券
  const couponRes = await getCoupons()
  if (couponRes.code === 0) {
    chainCoupon.value = couponRes.data.find(c => c.chainId === res.data.chainId && c.status !== 'used') || null
  }

  // 加载同产业链商品
  const relRes = await getProductsByChainId(res.data.chainId)
  if (relRes.code === 0) {
    relatedProducts.value = relRes.data.filter(p => p.id !== id).slice(0, 4)
  }
})

function onImgError(e) {
  e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#fff3df"/><text x="200" y="210" font-size="60" text-anchor="middle">📦</text></svg>')
}

async function handleAddCart() {
  const res = await cartStore.add(product.value.id)
  if (res.code === 0) {
    alert('已加入购物车')
  } else {
    alert(res.message)
  }
}

function handleBuyNow() {
  cartStore.add(product.value.id)
  router.push('/checkout')
}

function openNodeModal(node) {
  selectedNode.value = node
  showNodeModal.value = true
}
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 20px;
}

.breadcrumb a {
  color: var(--color-text-muted);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--color-primary);
}

.breadcrumb .current {
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 200px;
}

.detail-top {
  display: flex;
  gap: 32px;
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

@media (max-width: 768px) {
  .detail-top {
    flex-direction: column;
    gap: 16px;
    padding: 16px;
  }
}

.detail-image {
  width: 400px;
  flex-shrink: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--color-bg-soft);
}

@media (max-width: 768px) {
  .detail-image {
    width: 100%;
    aspect-ratio: 1;
  }
}

.detail-image img {
  width: 100%;
  height: auto;
  display: block;
}

.detail-info {
  flex: 1;
  min-width: 0;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.detail-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.4;
  margin-bottom: 6px;
}

.detail-subtitle {
  font-size: 14px;
  color: var(--color-text-muted);
  margin-bottom: 16px;
}

.detail-price-row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: rgba(225, 37, 27, 0.04);
  border-radius: 8px;
}

.detail-price {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-price);
}

.detail-original {
  font-size: 15px;
  color: var(--color-text-light);
  text-decoration: line-through;
}

.detail-discount {
  font-size: 13px;
  color: var(--color-primary);
  font-weight: 600;
}

.detail-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 16px;
}

.meta-item {
  font-size: 13px;
  color: var(--color-text-muted);
}

.meta-item span {
  color: var(--color-text-light);
  margin-right: 8px;
}

.detail-actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.detail-tip {
  font-size: 13px;
  color: var(--color-danger);
  margin-top: 8px;
}

.detail-section {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.section-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: -8px;
  margin-bottom: 16px;
}

.detail-description {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.8;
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
