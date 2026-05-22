<template>
  <div class="orders-view">
    <div class="page-container">
      <h2 class="page-title">📋 我的模拟订单</h2>

      <!-- 订单状态筛选 -->
      <div class="order-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="order-tab"
          :class="{ active: currentTab === tab.key }"
          @click="currentTab = tab.key"
        >{{ tab.label }} ({{ tab.count }})</button>
      </div>

      <!-- 订单列表 -->
      <div v-if="filteredOrders.length > 0" class="mt-16">
        <div v-for="order in filteredOrders" :key="order.id" class="order-card">
          <div class="order-header">
            <span class="order-id">订单号：{{ order.id }}</span>
            <span class="order-status" :style="{ color: getStatusColor(order.status) }">
              {{ getStatusLabel(order.status) }}
            </span>
          </div>
          <div class="order-body">
            <div v-for="item in order.items" :key="item.productId" class="order-item">
              <div class="item-image">
                <router-link :to="'/product/' + item.productId">
                  <img :src="item.cover || (BASE_URL + 'images/product-potato.svg')" :alt="item.title" />
                </router-link>
              </div>
              <div class="item-info">
                <div class="item-title">{{ item.title }}</div>
                <div class="item-spec">x{{ item.quantity }}</div>
              </div>
              <div class="item-price">¥{{ (item.price * item.quantity).toFixed(2) }}</div>
            </div>
          </div>
          <div class="order-footer">
            <div class="order-total">
              共 {{ order.items.reduce((s, i) => s + i.quantity, 0) }} 件，
              合计：<span class="total-price">¥{{ (order.finalAmount || order.totalPrice).toFixed(2) }}</span>
            </div>
            <div class="order-actions">
              <button
                v-if="order.status === 'pending'"
                class="btn btn-primary btn-sm"
                @click="handlePay(order.id)"
              >模拟支付</button>
              <button
                v-if="order.status === 'pending'"
                class="btn btn-ghost btn-sm"
                @click="handleCancel(order.id)"
              >取消订单</button>
              <button
                v-if="order.status === 'shipped'"
                class="btn btn-primary btn-sm"
                @click="handleConfirm(order.id)"
              >确认收货</button>
            </div>
          </div>
          <div class="order-time">下单时间：{{ order.createdAt }}</div>
        </div>
      </div>
      <EmptyState v-else title="暂无订单" description="快去下单吧">
        <template #action>
          <router-link to="/mall" class="btn btn-primary btn-sm">去逛逛</router-link>
        </template>
      </EmptyState>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getOrders, simulatePay, cancelOrder, confirmReceive, simulateShip } from '../api/localOrders.js'
import { getOrderStatusLabel, getOrderStatusColor } from '../utils/format.js'
import EmptyState from '../components/common/EmptyState.vue'

const BASE_URL = import.meta.env.BASE_URL || '/'

const orders = ref([])
const currentTab = ref('all')

const tabs = computed(() => [
  { key: 'all', label: '全部', count: orders.value.length },
  { key: 'pending', label: '待支付', count: orders.value.filter(o => o.status === 'pending').length },
  { key: 'paid', label: '已支付', count: orders.value.filter(o => o.status === 'paid').length },
  { key: 'shipped', label: '已发货', count: orders.value.filter(o => o.status === 'shipped').length },
  { key: 'completed', label: '已完成', count: orders.value.filter(o => o.status === 'completed').length },
  { key: 'cancelled', label: '已取消', count: orders.value.filter(o => o.status === 'cancelled').length }
])

const filteredOrders = computed(() => {
  if (currentTab.value === 'all') return orders.value
  return orders.value.filter(o => o.status === currentTab.value)
})

function getStatusLabel(status) { return getOrderStatusLabel(status) }
function getStatusColor(status) { return getOrderStatusColor(status) }

onMounted(async () => {
  const res = await getOrders()
  if (res.code === 0) orders.value = res.data
})

async function handlePay(id) {
  await simulatePay(id)
  await simulateShip(id)
  const res = await getOrders()
  if (res.code === 0) orders.value = res.data
  alert('模拟支付成功，已自动发货！')
}

async function handleCancel(id) {
  if (!confirm('确定取消此订单？')) return
  await cancelOrder(id)
  const res = await getOrders()
  if (res.code === 0) orders.value = res.data
}

async function handleConfirm(id) {
  await confirmReceive(id)
  const res = await getOrders()
  if (res.code === 0) orders.value = res.data
  alert('已确认收货')
}
</script>

<style scoped>
.page-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 16px;
}

.order-tabs {
  display: flex;
  gap: 4px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.order-tab {
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  color: var(--color-text-muted);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.order-tab:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.order-tab.active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.order-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  margin-bottom: 16px;
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border-light);
  font-size: 13px;
}

.order-id {
  color: var(--color-text-muted);
}

.order-status {
  font-weight: 600;
}

.order-body {
  padding: 12px 16px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
}

.order-item + .order-item {
  border-top: 1px dashed var(--color-border-light);
}

.item-image {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-bg-soft);
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-title {
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-spec {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.item-price {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  flex-shrink: 0;
}

.order-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-top: 1px solid var(--color-border-light);
}

.order-total {
  font-size: 14px;
  color: var(--color-text-muted);
}

.total-price {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-price);
}

.order-actions {
  display: flex;
  gap: 8px;
}

.order-time {
  font-size: 12px;
  color: var(--color-text-light);
  padding: 0 16px 12px;
}
</style>
