export const STORAGE_KEYS = {
  INIT_FLAG: 'agri_chain_init_flag',
  CURRENT_USER: 'agri_chain_current_user',
  PRODUCTS: 'agri_chain_products',
  CHAIN_NODES: 'agri_chain_chain_nodes',
  CART: 'agri_chain_cart',
  ORDERS: 'agri_chain_orders',
  COUPONS: 'agri_chain_coupons',
  LIVE_SCHEDULES: 'agri_chain_live_schedules',
  MERCHANTS: 'agri_chain_merchants',
  ADMIN_SESSION: 'agri_chain_admin_session',
  LIVE_RESERVATIONS: 'agri_chain_live_reservations'
}

export function getStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null || raw === undefined) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function setStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function removeStorage(key) {
  try {
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

export function clearDemoStorage() {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeStorage(key)
  })
}

// Seed data will be registered from seedData.js
let _seedData = null

export function registerSeedData(data) {
  _seedData = data
}

export function getSeedData() {
  return _seedData
}

export function initDemoDataIfNeeded() {
  const flag = getStorage(STORAGE_KEYS.INIT_FLAG)
  if (flag) return

  if (!_seedData) return

  const { seedProducts, seedChainNodes, seedLiveSchedules, seedCoupons, seedMerchants } = _seedData

  setStorage(STORAGE_KEYS.PRODUCTS, seedProducts || [])
  setStorage(STORAGE_KEYS.CHAIN_NODES, seedChainNodes || [])
  setStorage(STORAGE_KEYS.LIVE_SCHEDULES, seedLiveSchedules || [])
  setStorage(STORAGE_KEYS.COUPONS, seedCoupons || [])
  setStorage(STORAGE_KEYS.MERCHANTS, seedMerchants || [])
  setStorage(STORAGE_KEYS.CART, [])
  setStorage(STORAGE_KEYS.ORDERS, [])
  setStorage(STORAGE_KEYS.LIVE_RESERVATIONS, [])
  setStorage(STORAGE_KEYS.INIT_FLAG, true)
}
