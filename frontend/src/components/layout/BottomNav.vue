<template>
  <nav class="bottom-nav show-mobile-only">
    <router-link to="/" class="nav-item" :class="{ active: currentRoute === 'home' }">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">首页</span>
    </router-link>
    <router-link to="/mall" class="nav-item" :class="{ active: currentRoute === 'mall' }">
      <span class="nav-icon">🛍️</span>
      <span class="nav-label">商城</span>
    </router-link>
    <router-link to="/live" class="nav-item" :class="{ active: currentRoute === 'live' }">
      <span class="nav-icon">📹</span>
      <span class="nav-label">直播</span>
    </router-link>
    <router-link to="/profile" class="nav-item" :class="{ active: currentRoute === 'profile' }">
      <span class="nav-icon">👤</span>
      <span class="nav-label">我的</span>
    </router-link>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const currentRoute = computed(() => route.name)
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: var(--bottom-nav-height);
  background: var(--color-card);
  border-top: 1px solid var(--color-border-light);
  display: flex;
  align-items: center;
  justify-content: space-around;
  z-index: 100;
  padding-bottom: env(safe-area-inset-bottom, 0);
}

@media (min-width: 769px) {
  .bottom-nav {
    display: none;
  }
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 4px 12px;
  text-decoration: none;
  transition: all var(--transition-fast);
  flex: 1;
}

.nav-icon {
  font-size: 22px;
  line-height: 1;
}

.nav-label {
  font-size: 11px;
  color: var(--color-text-muted);
  font-weight: 500;
}

.nav-item.active .nav-label {
  color: var(--color-primary);
  font-weight: 600;
}
</style>
