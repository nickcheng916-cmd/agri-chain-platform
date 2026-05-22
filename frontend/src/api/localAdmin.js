import { STORAGE_KEYS, getStorage, setStorage, clearDemoStorage, initDemoDataIfNeeded } from './storage.js'

export async function getDashboardStats() {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const orders = getStorage(STORAGE_KEYS.ORDERS, [])
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  const lives = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])

  const totalSales = orders
    .filter(o => o.status !== 'cancelled')
    .reduce((sum, o) => sum + (o.totalPrice || o.totalAmount || 0), 0)

  return {
    code: 0,
    message: 'ok',
    data: {
      productCount: products.length,
      productOnCount: products.filter(p => p.status === 'on').length,
      orderCount: orders.length,
      totalSales: Math.round(totalSales * 100) / 100,
      couponCount: coupons.length,
      liveCount: lives.length,
      merchantCount: merchants.length
    }
  }
}

export async function resetAllDemoData() {
  clearDemoStorage()
  initDemoDataIfNeeded()
  return { code: 0, message: '演示数据已重置', data: null }
}

export async function exportDemoData() {
  const data = {}
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    data[key] = getStorage(storageKey)
  })
  return { code: 0, message: 'ok', data }
}

export async function importDemoData(jsonData) {
  try {
    if (!jsonData || typeof jsonData !== 'object') {
      return { code: 1, message: '数据格式错误', data: null }
    }
    Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
      if (jsonData[key] !== undefined) {
        setStorage(storageKey, jsonData[key])
      }
    })
    return { code: 0, message: '数据导入成功', data: null }
  } catch (e) {
    return { code: 1, message: '数据导入失败: ' + e.message, data: null }
  }
}
