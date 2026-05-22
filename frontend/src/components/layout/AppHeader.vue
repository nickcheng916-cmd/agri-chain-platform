<template>
  <header class="app-header">
    <div class="header-inner">
      <router-link to="/" class="header-logo">
        <span class="logo-icon">🌾</span>
        <span class="logo-text">助农产业链</span>
      </router-link>
      <nav class="header-nav hide-mobile">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/mall" class="nav-link">商城</router-link>
        <router-link to="/live" class="nav-link">直播专区</router-link>
      </nav>
      <div class="header-actions">
        <router-link to="/cart" class="header-action cart-action">
          <span>🛒</span>
          <span v-if="cartCount > 0" class="badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
        </router-link>
        <router-link to="/profile" class="header-action hide-mobile">
          <span>👤</span>
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'

const cartCount = ref(0)

function updateCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem('agri_chain_cart') || '[]')
    cartCount.value = cart.reduce((sum, item) => sum + item.quantity, 0)
  } catch {
    cartCount.value = 0
  }
}

onMounted(updateCartCount)

// 监听购物车变化（通过storage event或轮询）
setInterval(updateCartCount, 500)
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--header-height);
  background: var(--color-card);
  box-shadow: 0 2px 12px rgba(126, 74, 30, 0.06);
  z-index: 100;
}

.header-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 20px;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 24px;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 18px;
  font-weight: 700;
  color: var(--color-primary);
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  font-size: 24px;
}

.header-nav {
  display: flex;
  gap: 4px;
  flex: 1;
}

.nav-link {
  padding: 6px 16px;
  border-radius: var(--radius-small);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text);
  text-decoration: none;
  transition: all var(--transition-fast);
}

.nav-link:hover {
  background: var(--color-bg-soft);
  color: var(--color-primary);
}

.nav-link.router-link-exact-active {
  color: var(--color-primary);
  background: rgba(225, 37, 27, 0.06);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-action {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  text-decoration: none;
  transition: all var(--transition-fast);
  position: relative;
}

.header-action:hover {
  background: var(--color-bg-soft);
}

.cart-action .badge {
  position: absolute;
  top: -2px;
  right: -4px;
}
</style>
