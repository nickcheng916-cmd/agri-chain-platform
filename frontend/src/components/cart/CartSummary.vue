<template>
  <div class="cart-summary">
    <div class="summary-row">
      <span>共 {{ totalQuantity }} 件商品</span>
      <span class="summary-total">
        合计：<span class="total-price">¥{{ totalPrice.toFixed(2) }}</span>
      </span>
    </div>
    <div class="summary-tip" v-if="chainIds.length > 0">
      💡 购买后可获得 {{ chainIds.length }} 条产业链联动优惠券
    </div>
    <router-link to="/checkout" class="btn btn-primary btn-block btn-lg" v-if="totalQuantity > 0">
      去模拟结算
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  totalQuantity: { type: Number, default: 0 },
  totalPrice: { type: Number, default: 0 },
  chainIds: { type: Array, default: () => [] }
})
</script>

<style scoped>
.cart-summary {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 16px;
  box-shadow: var(--shadow-card);
  position: sticky;
  bottom: 80px;
}

@media (min-width: 769px) {
  .cart-summary {
    position: static;
  }
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--color-text-muted);
}

.total-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-price);
}

.summary-tip {
  font-size: 12px;
  color: var(--color-warning);
  margin-bottom: 12px;
}
</style>
