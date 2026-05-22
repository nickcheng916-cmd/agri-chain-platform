<template>
  <div class="admin-login-view">
    <div class="login-card">
      <div class="login-header">
        <span class="login-logo">🌾</span>
        <h2>管理后台登录</h2>
        <p class="login-subtitle">助农产业链平台管理系统</p>
      </div>
      <div class="login-notice">
        这是 GitHub Pages 纯前端演示项目，管理员登录仅用于原型展示，不具备真实安全性。
      </div>
      <div class="login-form">
        <div class="form-group">
          <input
            v-model="username"
            class="form-input"
            placeholder="管理员账号"
            @keyup.enter="handleLogin"
          />
        </div>
        <div class="form-group">
          <input
            v-model="password"
            type="password"
            class="form-input"
            placeholder="管理员密码"
            @keyup.enter="handleLogin"
          />
        </div>
        <button class="btn btn-primary btn-block btn-lg" @click="handleLogin">登录</button>
      </div>
      <div class="login-footer">
        <p>演示账号：admin / admin123</p>
        <router-link to="/" class="btn btn-ghost btn-sm mt-8">← 返回前台</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '../stores/adminStore.js'

const router = useRouter()
const adminStore = useAdminStore()
const username = ref('')
const password = ref('')

async function handleLogin() {
  if (!username.value || !password.value) return alert('请输入账号和密码')
  const res = await adminStore.login(username.value, password.value)
  if (res.code === 0) {
    router.push('/admin/dashboard')
  } else {
    alert(res.message)
  }
}
</script>

<style scoped>
.admin-login-view {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: var(--color-bg);
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 32px;
  box-shadow: var(--shadow-float);
}

.login-header {
  text-align: center;
  margin-bottom: 20px;
}

.login-logo {
  font-size: 40px;
  display: block;
  margin-bottom: 8px;
}

.login-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.login-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
}

.login-notice {
  font-size: 12px;
  color: var(--color-warning);
  padding: 10px 14px;
  background: rgba(217, 130, 43, 0.06);
  border-radius: 8px;
  border-left: 3px solid var(--color-warning);
  margin-bottom: 20px;
  line-height: 1.6;
}

.login-footer {
  text-align: center;
  margin-top: 20px;
}

.login-footer p {
  font-size: 12px;
  color: var(--color-text-light);
}
</style>
