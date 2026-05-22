<template>
  <div class="not-found-view">
    <div class="page-container">
      <div class="not-found-content">
        <div class="not-found-icon">🔍</div>
        <h1 class="not-found-title">页面不存在</h1>
        <p class="not-found-desc">您访问的页面不存在或已被移除</p>
        <router-link to="/" class="btn btn-primary">返回首页</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found-view {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.not-found-content {
  text-align: center;
}

.not-found-icon {
  font-size: 80px;
  margin-bottom: 16px;
}

.not-found-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.not-found-desc {
  font-size: 14px;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}
</style>
