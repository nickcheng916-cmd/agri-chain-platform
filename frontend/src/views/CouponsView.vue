<template>
  <div class="coupons-view">
    <div class="page-container">
      <h2 class="page-title">🎫 我的优惠券</h2>

      <div class="coupon-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="coupon-tab"
          :class="{ active: currentTab === tab.key }"
          @click="currentTab = tab.key"
        >{{ tab.label }} ({{ tab.count }})</button>
      </div>

      <div class="mt-16" v-if="filteredCoupons.length > 0">
        <div
          v-for="coupon in filteredCoupons"
          :key="coupon.id"
          class="coupon-card"
          :class="{ used: coupon.status === 'used' }"
        >
          <div class="coupon-left">
            <div class="coupon-value">
              {{ coupon.discountType === 'percent' ? coupon.discountValue * 10 : '¥' + coupon.discountValue }}
            </div>
            <div class="coupon-unit">
              {{ coupon.discountType === 'percent' ? '折' : '' }}
            </div>
          </div>
          <div class="coupon-right">
            <div class="coupon-title">{{ coupon.title }}</div>
            <div class="coupon-desc">{{ coupon.desc }}</div>
            <div class="coupon-expire">有效期至 {{ coupon.expiredAt }}</div>
            <div class="coupon-status-tag" v-if="coupon.status === 'claimed'">已领取 · 待使用</div>
            <div class="coupon-status-tag" v-else-if="coupon.status === 'used'">已使用</div>
            <div class="coupon-status-tag" v-else>可领取</div>
          </div>
        </div>
      </div>
      <EmptyState v-else title="暂无优惠券" description="购买商品后可自动获得产业链联动优惠券" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getCoupons } from '../api/localCoupons.js'
import EmptyState from '../components/common/EmptyState.vue'

const coupons = ref([])
const currentTab = ref('available')

const tabs = computed(() => [
  { key: 'all', label: '全部', count: coupons.value.length },
  { key: 'available', label: '可领取', count: coupons.value.filter(c => c.status === 'available').length },
  { key: 'claimed', label: '已领取', count: coupons.value.filter(c => c.status === 'claimed').length },
  { key: 'used', label: '已使用', count: coupons.value.filter(c => c.status === 'used').length }
])

const filteredCoupons = computed(() => {
  if (currentTab.value === 'all') return coupons.value
  return coupons.value.filter(c => c.status === currentTab.value)
})

onMounted(async () => {
  const res = await getCoupons()
  if (res.code === 0) coupons.value = res.data
})
</script>

<style scoped>
.page-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
}

.coupon-tabs {
  display: flex;
  gap: 4px;
}

.coupon-tab {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-muted);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}

.coupon-tab:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.coupon-tab.active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.coupon-status-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  margin-top: 6px;
  background: rgba(225, 37, 27, 0.06);
  color: var(--color-primary);
}

.coupon-card.used .coupon-status-tag {
  background: var(--color-bg-soft);
  color: var(--color-text-light);
}
</style>
