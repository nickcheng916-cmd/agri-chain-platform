<template>
  <div class="quick-entry-grid">
    <router-link to="/mall" class="entry-item">
      <div class="entry-icon">🛍️</div>
      <div class="entry-label">商城</div>
    </router-link>
    <router-link to="/live" class="entry-item">
      <div class="entry-icon">📹</div>
      <div class="entry-label">直播专区</div>
    </router-link>
    <router-link to="/orders" class="entry-item">
      <div class="entry-icon">📋</div>
      <div class="entry-label">我的订单</div>
    </router-link>
    <router-link to="/coupons" class="entry-item">
      <div class="entry-icon">🎫</div>
      <div class="entry-label">优惠券</div>
    </router-link>
  </div>
</template>

<style scoped>
.quick-entry-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 16px;
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
}

.entry-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  padding: 8px;
  border-radius: 10px;
  transition: background var(--transition-fast);
}

.entry-item:hover {
  background: var(--color-bg-soft);
}

.entry-icon {
  font-size: 28px;
}

.entry-label {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
}
</style>
