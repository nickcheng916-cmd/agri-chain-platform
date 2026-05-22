import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'
import { clearCart } from './localCart.js'

export async function createOrder(orderPayload) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = {
    id: 'ORD-' + Date.now(),
    ...orderPayload,
    status: 'pending',
    createdAt: new Date().toLocaleString('zh-CN'),
    paidAt: null,
    shippedAt: null,
    completedAt: null,
    cancelledAt: null
  }
  orders.unshift(order)
  setStorage(STORAGE_KEYS.ORDERS, orders)

  // 清空已结算商品
  await clearCart()

  return { code: 0, message: '模拟订单已生成', data: order }
}

export async function getOrders() {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  return { code: 0, message: 'ok', data: orders }
}

export async function getOrderById(id) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = orders.find(o => o.id === id) || null
  if (!order) return { code: 1, message: '订单不存在', data: null }
  return { code: 0, message: 'ok', data: order }
}

export async function cancelOrder(id) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = orders.find(o => o.id === id)
  if (!order) return { code: 1, message: '订单不存在', data: null }
  if (order.status !== 'pending') return { code: 1, message: '当前状态不可取消', data: null }
  order.status = 'cancelled'
  order.cancelledAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.ORDERS, orders)
  return { code: 0, message: '订单已取消', data: order }
}

export async function confirmReceive(id) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = orders.find(o => o.id === id)
  if (!order) return { code: 1, message: '订单不存在', data: null }
  if (order.status !== 'shipped') return { code: 1, message: '当前状态不可确认收货', data: null }
  order.status = 'completed'
  order.completedAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.ORDERS, orders)
  return { code: 0, message: '已确认收货', data: order }
}

export async function simulatePay(id) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = orders.find(o => o.id === id)
  if (!order) return { code: 1, message: '订单不存在', data: null }
  if (order.status !== 'pending') return { code: 1, message: '当前状态不可模拟支付', data: null }
  order.status = 'paid'
  order.paidAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.ORDERS, orders)
  return { code: 0, message: '模拟支付成功', data: order }
}

export async function simulateShip(id) {
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const order = orders.find(o => o.id === id)
  if (!order) return { code: 1, message: '订单不存在', data: null }
  if (order.status !== 'paid') return { code: 1, message: '当前状态不可发货', data: null }
  order.status = 'shipped'
  order.shippedAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.ORDERS, orders)
  return { code: 0, message: '已发货', data: order }
}
