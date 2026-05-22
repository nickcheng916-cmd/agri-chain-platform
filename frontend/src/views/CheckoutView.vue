<template>
  <div class="checkout-view">
    <div class="page-container">
      <h2 class="page-title">📝 模拟结算</h2>
      <p class="checkout-notice">
        这是原型演示，不接入真实支付。请勿填写真实敏感信息。
      </p>

      <div v-if="cartItems.length > 0">
        <div class="checkout-layout">
          <!-- 左侧：收货信息和优惠券 -->
          <div class="checkout-form">
            <!-- 收货信息 -->
            <div class="form-section">
              <h3 class="section-title">收货信息</h3>
              <div class="form-group">
                <label class="form-label">收货人</label>
                <input v-model="form.name" class="form-input" placeholder="请输入收货人姓名" />
              </div>
              <div class="form-group">
                <label class="form-label">联系电话</label>
                <input v-model="form.phone" class="form-input" placeholder="请输入联系电话" />
              </div>
              <div class="form-group">
                <label class="form-label">收货地址</label>
                <textarea v-model="form.address" class="form-input" rows="2" placeholder="请输入收货地址（演示用，请勿填写真实地址）"></textarea>
              </div>
            </div>

            <!-- 优惠券 -->
            <div class="form-section mt-16">
              <h3 class="section-title">选择优惠券</h3>
              <div v-if="availableCoupons.length > 0">
                <div
                  v-for="c in availableCoupons"
                  :key="c.id"
                  class="coupon-select-item"
                  :class="{ selected: selectedCouponId === c.id }"
                  @click="selectCoupon(c)"
                >
                  <div class="coupon-select-info">
                    <span class="coupon-select-title">{{ c.title }}</span>
                    <span class="coupon-select-desc">{{ c.desc }}</span>
                  </div>
                  <div class="coupon-select-value">
                    {{ c.discountType === 'percent' ? (c.discountValue * 10) + '折' : '¥' + c.discountValue }}
                  </div>
                </div>
              </div>
              <p v-else class="text-muted" style="font-size:13px;padding:12px;">暂无可用优惠券</p>
            </div>
          </div>

          <!-- 右侧：订单确认 -->
          <div class="checkout-summary">
            <h3 class="section-title">订单确认</h3>
            <div class="order-items">
              <div v-for="item in cartItems" :key="item.productId" class="order-item">
                <div class="order-item-img">
                  <img :src="item.product?.cover" :alt="item.product?.title" />
                </div>
                <div class="order-item-info">
                  <div class="order-item-title">{{ item.product?.title }}</div>
                  <div class="order-item-spec">x{{ item.quantity }}</div>
                </div>
                <div class="order-item-price">¥{{ (item.product?.price * item.quantity).toFixed(2) }}</div>
              </div>
            </div>

            <div class="divider"></div>

            <div class="amount-row">
              <span>商品总额</span>
              <span>¥{{ totalAmount.toFixed(2) }}</span>
            </div>
            <div class="amount-row" v-if="discountAmount > 0">
              <span>优惠券抵扣</span>
              <span class="text-price">-¥{{ discountAmount.toFixed(2) }}</span>
            </div>
            <div class="amount-row total-row">
              <span>应付金额</span>
              <span class="total-price">¥{{ finalAmount.toFixed(2) }}</span>
            </div>

            <button class="btn btn-primary btn-block btn-lg mt-16" @click="handleSubmitOrder">
              提交模拟订单
            </button>
          </div>
        </div>
      </div>
      <EmptyState v-else title="购物车是空的" description="去商城挑选商品后再来结算吧">
        <template #action>
          <router-link to="/mall" class="btn btn-primary btn-sm">去逛逛</router-link>
        </template>
      </EmptyState>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore.js'
import { getAvailableCoupons, calculateDiscount } from '../api/localCoupons.js'
import { createOrder } from '../api/localOrders.js'
import { autoIssueChainCoupon } from '../api/localCoupons.js'
import EmptyState from '../components/common/EmptyState.vue'

const router = useRouter()
const cartStore = useCartStore()

const form = ref({
  name: '',
  phone: '',
  address: ''
})
const cartItems = ref([])
const availableCoupons = ref([])
const selectedCouponId = ref(null)

const totalAmount = computed(() => {
  return cartItems.value.reduce((sum, item) => sum + (item.product?.price || 0) * item.quantity, 0)
})

const selectedCoupon = computed(() => {
  return availableCoupons.value.find(c => c.id === selectedCouponId.value) || null
})

const discountAmount = computed(() => {
  if (!selectedCoupon.value) return 0
  return calculateDiscount(selectedCoupon.value, totalAmount.value)
})

const finalAmount = computed(() => {
  return Math.max(0, totalAmount.value - discountAmount.value)
})

onMounted(async () => {
  await cartStore.loadCart()
  cartItems.value = [...cartStore.items]

  // 获取可用优惠券
  const couponRes = await getAvailableCoupons(null, totalAmount.value)
  if (couponRes.code === 0) availableCoupons.value = couponRes.data
})

function selectCoupon(coupon) {
  selectedCouponId.value = selectedCouponId.value === coupon.id ? null : coupon.id
}

async function handleSubmitOrder() {
  if (!form.value.name.trim()) return alert('请输入收货人姓名')
  if (!form.value.address.trim()) return alert('请输入收货地址')

  const orderPayload = {
    items: cartItems.value.map(item => ({
      productId: item.productId,
      title: item.product?.title,
      price: item.product?.price,
      quantity: item.quantity,
      cover: item.product?.cover
    })),
    totalPrice: totalAmount.value,
    discountAmount: discountAmount.value,
    finalAmount: finalAmount.value,
    couponId: selectedCouponId.value,
    shippingInfo: { ...form.value },
    chainIds: cartStore.summary.chainIds
  }

  const res = await createOrder(orderPayload)
  if (res.code === 0) {
    // 自动发放产业链优惠券
    const chainIds = [...new Set(cartItems.value.map(i => i.product?.chainId).filter(Boolean))]
    for (const chainId of chainIds) {
      await autoIssueChainCoupon(chainId)
    }

    alert('模拟订单已生成！同时已发放产业链优惠券。')
    router.push('/orders')
  } else {
    alert(res.message)
  }
}
</script>

<style scoped>
.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.checkout-notice {
  font-size: 13px;
  color: var(--color-warning);
  padding: 10px 16px;
  background: rgba(217, 130, 43, 0.06);
  border-radius: 8px;
  border-left: 4px solid var(--color-warning);
  margin-bottom: 20px;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
}

@media (max-width: 900px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

.form-section {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.coupon-select-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border: 1.5px solid var(--color-border);
  border-radius: 10px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.coupon-select-item:hover {
  border-color: var(--color-primary);
}

.coupon-select-item.selected {
  border-color: var(--color-primary);
  background: rgba(225, 37, 27, 0.04);
}

.coupon-select-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.coupon-select-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  display: block;
  margin-top: 2px;
}

.coupon-select-value {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-primary);
  flex-shrink: 0;
  margin-left: 12px;
}

.checkout-summary {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
  position: sticky;
  top: calc(var(--header-height) + 20px);
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.order-item-img {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-bg-soft);
}

.order-item-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.order-item-info {
  flex: 1;
  min-width: 0;
}

.order-item-title {
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.order-item-spec {
  font-size: 12px;
  color: var(--color-text-muted);
}

.order-item-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  flex-shrink: 0;
}

.amount-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 14px;
  color: var(--color-text-muted);
}

.total-row {
  border-top: 1px solid var(--color-border-light);
  margin-top: 8px;
  padding-top: 12px;
}

.total-row .total-price {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-price);
}
</style>
