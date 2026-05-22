<template>
  <div class="chain-discount-box" v-if="coupon">
    <div class="discount-header">
      <span class="discount-icon">🎫</span>
      <span class="discount-title">{{ coupon.title }}</span>
    </div>
    <div class="discount-desc">{{ coupon.desc }}</div>
    <div class="discount-meta">
      <span class="discount-condition">满 ¥{{ coupon.threshold }} 可用</span>
      <span class="discount-expire">有效期至 {{ coupon.expiredAt }}</span>
    </div>
  </div>
  <div class="chain-discount-box chain-discount-empty" v-else>
    <span class="discount-icon">🎫</span>
    <span>购买本产业链任一环节商品后，可获得整条产业链联动优惠</span>
  </div>
</template>

<script setup>
defineProps({
  coupon: { type: Object, default: null }
})
</script>

<style scoped>
.chain-discount-box {
  background: linear-gradient(135deg, rgba(225, 37, 27, 0.04), rgba(255, 122, 26, 0.04));
  border: 1.5px dashed var(--color-border);
  border-radius: var(--radius-card);
  padding: 16px;
}

.chain-discount-empty {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--color-text-muted);
}

.discount-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.discount-icon {
  font-size: 20px;
}

.discount-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-primary);
}

.discount-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 8px;
  line-height: 1.6;
}

.discount-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--color-text-light);
}
</style>
