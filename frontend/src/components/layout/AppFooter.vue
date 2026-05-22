<template>
  <footer class="app-footer">
    <div class="footer-inner">
      <div class="footer-info">
        <p class="footer-brand">🌾 助农产业链平台</p>
        <p class="footer-desc">看得见产地，买得到安心 —— 从一颗种子到一份餐桌礼盒</p>
      </div>
      <div class="footer-links">
        <router-link to="/">首页</router-link>
        <router-link to="/mall">商城</router-link>
        <router-link to="/live">直播专区</router-link>
        <router-link to="/profile">个人中心</router-link>
      </div>
      <div class="footer-notice">
        <p>本项目为纯前端演示项目，所有数据仅保存在浏览器本地</p>
        <p>不具备真实支付、真实登录等生产级安全能力</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--color-card);
  border-top: 1px solid var(--color-border-light);
  padding: 30px 20px;
  margin-top: auto;
}

.footer-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  text-align: center;
}

.footer-brand {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.footer-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 16px;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 16px;
}

.footer-links a {
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: var(--color-primary);
}

.footer-notice {
  font-size: 11px;
  color: var(--color-text-light);
  line-height: 1.8;
}
</style>
