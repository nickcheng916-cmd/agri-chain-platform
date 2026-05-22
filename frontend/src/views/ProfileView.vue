<template>
  <div class="profile-view">
    <div class="page-container">
      <!-- 用户信息 -->
      <div class="profile-header">
        <div class="user-avatar">{{ userStore.currentUser?.nickname?.[0] || '游客' }}</div>
        <div class="user-info" v-if="userStore.currentUser">
          <div class="user-name">{{ userStore.currentUser.nickname }}</div>
          <div class="user-type">游客用户</div>
        </div>
        <div class="user-info" v-else>
          <div class="user-name">未登录</div>
          <div class="user-type">登录后体验完整功能</div>
        </div>
      </div>

      <!-- 登录表单 -->
      <div class="login-section mt-16" v-if="!userStore.currentUser">
        <div class="panel">
          <div class="form-group">
            <input
              v-model="nickname"
              class="form-input"
              placeholder="输入昵称即可登录"
              @keyup.enter="handleLogin"
            />
          </div>
          <button class="btn btn-primary btn-block" @click="handleLogin">游客登录</button>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="menu-section mt-16">
        <router-link to="/orders" class="menu-item">
          <span class="menu-icon">📋</span>
          <span class="menu-label">我的订单</span>
          <span class="menu-arrow">→</span>
        </router-link>
        <router-link to="/coupons" class="menu-item">
          <span class="menu-icon">🎫</span>
          <span class="menu-label">我的优惠券</span>
          <span class="menu-arrow">→</span>
        </router-link>
        <router-link to="/cart" class="menu-item">
          <span class="menu-icon">🛒</span>
          <span class="menu-label">购物车</span>
          <span class="menu-arrow">→</span>
        </router-link>
      </div>

      <!-- 管理入口 -->
      <div class="menu-section mt-16">
        <router-link to="/admin/login" class="menu-item">
          <span class="menu-icon">⚙️</span>
          <span class="menu-label">管理后台入口</span>
          <span class="menu-arrow">→</span>
        </router-link>
      </div>

      <!-- 数据管理 -->
      <div class="menu-section mt-16">
        <div class="menu-section-title">数据管理</div>
        <button class="menu-item" @click="handleExport">
          <span class="menu-icon">📤</span>
          <span class="menu-label">导出演示数据</span>
          <span class="menu-arrow">→</span>
        </button>
        <button class="menu-item" @click="handleImport">
          <span class="menu-icon">📥</span>
          <span class="menu-label">导入演示数据</span>
          <span class="menu-arrow">→</span>
        </button>
        <button class="menu-item menu-item-danger" @click="handleReset">
          <span class="menu-icon">🗑️</span>
          <span class="menu-label">重置演示数据</span>
          <span class="menu-arrow">→</span>
        </button>
        <input type="file" ref="fileInput" accept=".json" style="display:none" @change="onFileImport" />
      </div>

      <!-- 退出登录 -->
      <div class="mt-16" v-if="userStore.currentUser">
        <button class="btn btn-outline btn-block" @click="handleLogout">退出登录</button>
      </div>

      <!-- 提示 -->
      <div class="mt-24 notice-box">
        <p>⚠️ 当前数据仅保存在本浏览器中，换设备或清理浏览器后数据会消失。</p>
        <p>本项目为纯前端演示项目，不具备真实安全能力，请勿用于生产环境。</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/userStore.js'
import { exportDemoData, importDemoData, resetAllDemoData } from '../api/localAdmin.js'
import { initDemoDataIfNeeded } from '../api/storage.js'

const userStore = useUserStore()
const nickname = ref('')
const fileInput = ref(null)

onMounted(() => {
  userStore.loadUser()
})

async function handleLogin() {
  if (!nickname.value.trim()) return
  const res = await userStore.loginAsGuestAction(nickname.value.trim())
  if (res.code === 0) {
    nickname.value = ''
  } else {
    alert(res.message)
  }
}

function handleLogout() {
  userStore.logout()
}

async function handleExport() {
  const res = await exportDemoData()
  if (res.code === 0) {
    const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'agri-chain-demo-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }
}

function handleImport() {
  fileInput.value.click()
}

async function onFileImport(e) {
  const file = e.target.files[0]
  if (!file) return
  try {
    const text = await file.text()
    const data = JSON.parse(text)
    const res = await importDemoData(data)
    if (res.code === 0) {
      alert('数据导入成功')
      location.reload()
    } else {
      alert(res.message)
    }
  } catch {
    alert('文件解析失败，请选择有效的 JSON 文件')
  }
  e.target.value = ''
}

async function handleReset() {
  if (!confirm('确定要重置所有演示数据吗？')) return
  const res = await resetAllDemoData()
  if (res.code === 0) {
    alert('演示数据已重置')
    location.reload()
  }
}
</script>

<style scoped>
.profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.user-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  flex-shrink: 0;
}

.user-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
}

.user-type {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.menu-section {
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.menu-section-title {
  padding: 14px 16px 4px;
  font-size: 12px;
  font-weight: 600;
  color: var(--color-text-light);
  text-transform: uppercase;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-top: 1px solid var(--color-border-light);
  font-size: 14px;
  color: var(--color-text);
  text-decoration: none;
  text-align: left;
  width: 100%;
  transition: background var(--transition-fast);
}

.menu-item:first-child {
  border-top: none;
}

.menu-item:hover {
  background: var(--color-bg-soft);
}

.menu-icon {
  font-size: 18px;
}

.menu-label {
  flex: 1;
}

.menu-arrow {
  color: var(--color-text-light);
}

.menu-item-danger {
  color: var(--color-danger);
}

.menu-item-danger .menu-label {
  color: var(--color-danger);
}

.notice-box {
  background: var(--color-bg-soft);
  border-radius: var(--radius-small);
  padding: 14px 16px;
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.8;
}
</style>
