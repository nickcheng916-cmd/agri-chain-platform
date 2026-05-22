<template>
  <aside class="admin-sidebar">
    <div class="sidebar-brand">
      <span>🌾</span>
      <span>助农平台后台</span>
    </div>
    <nav class="sidebar-nav">
      <router-link to="/admin/dashboard" class="sidebar-link" :class="{ active: currentRoute === 'admin-dashboard' }">
        <span>📊</span> 数据看板
      </router-link>
      <router-link to="/admin/products" class="sidebar-link" :class="{ active: currentRoute === 'admin-products' }">
        <span>📦</span> 商品管理
      </router-link>
      <router-link to="/admin/videos" class="sidebar-link" :class="{ active: currentRoute === 'admin-videos' }">
        <span>🎬</span> 视频管理
      </router-link>
      <router-link to="/admin/live-schedule" class="sidebar-link" :class="{ active: currentRoute === 'admin-live-schedule' }">
        <span>📡</span> 直播排班
      </router-link>
      <router-link to="/admin/merchants" class="sidebar-link" :class="{ active: currentRoute === 'admin-merchants' }">
        <span>🏪</span> 商户信息
      </router-link>
    </nav>
    <div class="sidebar-footer">
      <router-link to="/" class="sidebar-link">
        <span>🏠</span> 返回前台
      </router-link>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentRoute = computed(() => route.name)
</script>

<style scoped>
.admin-sidebar {
  width: 220px;
  height: 100vh;
  background: var(--color-card);
  border-right: 1px solid var(--color-border-light);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 200;
}

.sidebar-brand {
  padding: 20px;
  font-size: 16px;
  font-weight: 700;
  color: var(--color-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--color-border-light);
}

.sidebar-nav {
  flex: 1;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.sidebar-link:hover {
  background: var(--color-bg-soft);
  color: var(--color-text);
}

.sidebar-link.active {
  background: rgba(225, 37, 27, 0.06);
  color: var(--color-primary);
  font-weight: 600;
}

.sidebar-footer {
  padding: 12px;
  border-top: 1px solid var(--color-border-light);
}
</style>
