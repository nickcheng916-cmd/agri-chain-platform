<template>
  <div class="home-view">
    <div class="page-container">
      <!-- 搜索框 -->
      <div class="search-bar">
        <input
          v-model="keyword"
          class="search-input"
          placeholder="搜索农产品、产地..."
          @keyup.enter="handleSearch"
        />
        <button class="btn btn-primary btn-sm" @click="handleSearch">搜索</button>
      </div>

      <!-- 轮播图 -->
      <div class="mt-16">
        <HomeBanner />
      </div>

      <!-- 快捷入口 -->
      <div class="mt-16">
        <QuickEntryGrid />
      </div>

      <!-- 热门农产品 -->
      <div class="mt-24">
        <HotProductSection />
      </div>

      <!-- 产业链展示 -->
      <div class="mt-24 chain-showcase">
        <h2 class="section-title">🔗 产业链展示</h2>
        <div class="chain-cards">
          <div
            v-for="chain in chainList"
            :key="chain.id"
            class="chain-card"
            @click="goToChain(chain)"
          >
            <div class="chain-card-icon">{{ chain.icon }}</div>
            <div class="chain-card-name">{{ chain.name }}</div>
            <div class="chain-card-desc">{{ chain.desc }}</div>
            <div class="chain-card-count">{{ chain.productCount }} 件商品</div>
          </div>
        </div>
      </div>

      <!-- 项目价值说明 -->
      <div class="mt-24 value-section">
        <h2 class="section-title">🌟 平台特色</h2>
        <div class="value-grid">
          <div class="value-item">
            <div class="value-icon">🔍</div>
            <div class="value-title">六大节点可视</div>
            <div class="value-desc">从源头农资到终端组合，完整展示农产品产业链六大环节</div>
          </div>
          <div class="value-item">
            <div class="value-icon">📹</div>
            <div class="value-title">实景视频溯源</div>
            <div class="value-desc">定点摄像头实时展示产地实景，让消费者亲眼所见</div>
          </div>
          <div class="value-item">
            <div class="value-icon">🎫</div>
            <div class="value-title">链属联动优惠</div>
            <div class="value-desc">购买任一环节商品，即可获得整条产业链联动优惠券</div>
          </div>
          <div class="value-item">
            <div class="value-icon">👩‍🌾</div>
            <div class="value-title">助农数字化运营</div>
            <div class="value-desc">帮助县域涉农商户实现数字化管理和品牌推广</div>
          </div>
        </div>
      </div>

      <!-- 首页文案 -->
      <div class="mt-24 home-slogan">
        <div class="slogan-card">
          <p class="slogan-main">看得见产地，买得到安心</p>
          <p class="slogan-sub">从一颗种子到一份餐桌礼盒，完整展示农产品背后的产业链。</p>
          <p class="slogan-sub">直播只负责真实展示，购物回到商品页完成。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getProducts } from '../api/localProducts.js'
import HomeBanner from '../components/home/HomeBanner.vue'
import QuickEntryGrid from '../components/home/QuickEntryGrid.vue'
import HotProductSection from '../components/home/HotProductSection.vue'

const router = useRouter()
const keyword = ref('')

const chainList = ref([
  { id: 'chain-potato', name: '高原土豆产业链', icon: '🥔', desc: '甘肃定西 · 从种薯到礼盒', productCount: 0 },
  { id: 'chain-apple', name: '山地苹果产业链', icon: '🍎', desc: '陕西洛川 · 从苗木到脆片', productCount: 0 },
  { id: 'chain-corn', name: '甜玉米产业链', icon: '🌽', desc: '山西忻州 · 从种子到罐头', productCount: 0 }
])

onMounted(async () => {
  const res = await getProducts({ status: 'on' })
  if (res.code === 0) {
    chainList.value.forEach(chain => {
      chain.productCount = res.data.filter(p => p.chainId === chain.id).length
    })
  }
})

function handleSearch() {
  if (keyword.value.trim()) {
    router.push('/mall?keyword=' + encodeURIComponent(keyword.value.trim()))
  }
}

function goToChain(chain) {
  router.push('/mall?chainId=' + chain.id)
}
</script>

<style scoped>
.search-bar {
  display: flex;
  gap: 8px;
}

.search-input {
  flex: 1;
  padding: 10px 16px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-small);
  font-size: 14px;
  background: var(--color-card);
  transition: border-color var(--transition-fast);
}

.search-input:focus {
  border-color: var(--color-primary);
}

.chain-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

@media (max-width: 768px) {
  .chain-cards {
    grid-template-columns: 1fr;
  }
}

.chain-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 20px;
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition: all var(--transition-normal);
}

.chain-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-3px);
}

.chain-card-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.chain-card-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.chain-card-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 8px;
}

.chain-card-count {
  font-size: 12px;
  color: var(--color-primary);
  font-weight: 600;
}

.value-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (max-width: 768px) {
  .value-grid {
    grid-template-columns: 1fr;
  }
}

.value-item {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 20px;
  box-shadow: var(--shadow-card);
}

.value-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.value-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.value-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.home-slogan {
  margin-bottom: 40px;
}

.slogan-card {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  border-radius: var(--radius-card);
  padding: 32px;
  text-align: center;
  color: #fff;
}

.slogan-main {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

.slogan-sub {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 6px;
  line-height: 1.7;
}
</style>
