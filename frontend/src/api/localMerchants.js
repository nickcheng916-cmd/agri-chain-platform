import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'

export async function getMerchants() {
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  return { code: 0, message: 'ok', data: merchants }
}

export async function getMerchantById(id) {
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  const merchant = merchants.find(m => m.id === id) || null
  if (!merchant) return { code: 1, message: '商户不存在', data: null }
  return { code: 0, message: 'ok', data: merchant }
}

export async function createMerchant(payload) {
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  payload.id = payload.id || ('m-' + Date.now())
  payload.joinedAt = payload.joinedAt || new Date().toISOString().split('T')[0]
  payload.status = payload.status || 'active'
  merchants.push(payload)
  setStorage(STORAGE_KEYS.MERCHANTS, merchants)
  return { code: 0, message: '商户创建成功', data: payload }
}

export async function updateMerchant(id, patch) {
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  const index = merchants.findIndex(m => m.id === id)
  if (index === -1) return { code: 1, message: '商户不存在', data: null }
  merchants[index] = { ...merchants[index], ...patch, id }
  setStorage(STORAGE_KEYS.MERCHANTS, merchants)
  return { code: 0, message: '更新成功', data: merchants[index] }
}

export async function deleteMerchant(id) {
  let merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  const index = merchants.findIndex(m => m.id === id)
  if (index === -1) return { code: 1, message: '商户不存在', data: null }
  merchants.splice(index, 1)
  setStorage(STORAGE_KEYS.MERCHANTS, merchants)
  return { code: 0, message: '删除成功', data: null }
}

export async function toggleMerchantStatus(id) {
  const merchants = getStorage(STORAGE_KEYS.MERCHANTS, [])
  const merchant = merchants.find(m => m.id === id)
  if (!merchant) return { code: 1, message: '商户不存在', data: null }
  merchant.status = merchant.status === 'active' ? 'inactive' : 'active'
  setStorage(STORAGE_KEYS.MERCHANTS, merchants)
  return { code: 0, message: '状态更新成功', data: merchant }
}
