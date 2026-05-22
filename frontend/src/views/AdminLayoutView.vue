<template>
  <div class="admin-layout">
    <AdminSidebar />
    <div class="admin-main">
      <header class="admin-topbar">
        <div class="topbar-left">
          <button class="sidebar-toggle show-mobile-only" @click="sidebarOpen = !sidebarOpen">☰</button>
          <h2 class="topbar-title">{{ pageTitle }}</h2>
        </div>
        <div class="topbar-right">
          <span class="admin-badge">管理员</span>
          <button class="btn btn-ghost btn-sm" @click="handleLogout">退出后台</button>
        </div>
      </header>
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAdminStore } from '../stores/adminStore.js'
import AdminSidebar from '../components/admin/AdminSidebar.vue'

const router = useRouter()
const route = useRoute()
const adminStore = useAdminStore()
const sidebarOpen = ref(false)

const pageTitle = computed(() => {
  const map = {
    'admin-dashboard': '数据看板',
    'admin-products': '商品管理',
    'admin-videos': '视频管理',
    'admin-live-schedule': '直播排班',
    'admin-merchants': '商户信息'
  }
  return map[route.name] || '后台管理'
})

function handleLogout() {
  adminStore.logout()
  router.push('/admin/login')
}
</script>



<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.admin-main {
  flex: 1;
  margin-left: 220px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.admin-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 60px;
  background: var(--color-card);
  border-bottom: 1px solid var(--color-border-light);
  position: sticky;
  top: 0;
  z-index: 50;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sidebar-toggle {
  font-size: 20px;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.sidebar-toggle:hover {
  background: var(--color-bg-soft);
}

.topbar-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--color-text);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.admin-badge {
  padding: 4px 10px;
  background: rgba(225, 37, 27, 0.08);
  color: var(--color-primary);
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.admin-content {
  flex: 1;
  padding: 24px;
  background: var(--color-bg);
}

@media (max-width: 768px) {
  .admin-main {
    margin-left: 0;
  }
}
</style>
