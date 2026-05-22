<template>
  <div class="admin-dashboard">
    <div class="stats-grid">
      <StatCard icon="📦" label="商品总数" :value="stats?.productCount || 0" />
      <StatCard icon="✅" label="上架商品" :value="stats?.productOnCount || 0" />
      <StatCard icon="📋" label="模拟订单" :value="stats?.orderCount || 0" />
      <StatCard icon="💰" label="模拟销售额" :value="'¥' + (stats?.totalSales || 0)" />
      <StatCard icon="🎫" label="优惠券" :value="stats?.couponCount || 0" />
      <StatCard icon="📡" label="直播排班" :value="stats?.liveCount || 0" />
      <StatCard icon="🏪" label="商户数" :value="stats?.merchantCount || 0" />
    </div>

    <div class="mt-24 data-actions">
      <h3 class="section-title">数据管理</h3>
      <div class="action-grid">
        <button class="btn btn-outline" @click="handleReset">🔄 重置演示数据</button>
        <button class="btn btn-outline" @click="handleExport">📤 导出数据 JSON</button>
      </div>
    </div>

    <div class="mt-24 notice-box">
      <p>📊 以上统计数据来自浏览器本地 localStorage，不是真实全站数据。</p>
      <p>⚠️ 本项目为纯前端 Demo，不具备真实安全能力，请勿用于生产环境。</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAdminStore } from '../stores/adminStore.js'
import { resetAllDemoData, exportDemoData } from '../api/localAdmin.js'
import StatCard from '../components/admin/StatCard.vue'

const adminStore = useAdminStore()
const stats = ref(null)

onMounted(async () => {
  await adminStore.loadStats()
  stats.value = adminStore.stats
})

async function handleReset() {
  if (!confirm('确定要重置所有演示数据吗？')) return
  await resetAllDemoData()
  await adminStore.loadStats()
  stats.value = adminStore.stats
  alert('演示数据已重置')
}

async function handleExport() {
  const res = await exportDemoData()
  if (res.code === 0) {
    const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'agri-chain-admin-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.data-actions {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 20px;
  box-shadow: var(--shadow-card);
}

.action-grid {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.notice-box {
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.8;
}
</style>
