import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'

export async function getCoupons() {
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  return { code: 0, message: 'ok', data: coupons }
}

export async function getAvailableCoupons(chainId, amount) {
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  const now = new Date()
  const filtered = coupons.filter(c => {
    if (c.status !== 'available') return false
    if (chainId && c.chainId && c.chainId !== chainId) return false
    if (c.threshold && amount < c.threshold) return false
    if (c.expiredAt && new Date(c.expiredAt) < now) return false
    return true
  })
  return { code: 0, message: 'ok', data: filtered }
}

export async function claimCoupon(couponId) {
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  const coupon = coupons.find(c => c.id === couponId)
  if (!coupon) return { code: 1, message: '优惠券不存在', data: null }
  if (coupon.status !== 'available') return { code: 1, message: '优惠券不可领取', data: null }

  coupon.status = 'claimed'
  coupon.claimedAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.COUPONS, coupons)
  return { code: 0, message: '优惠券已领取', data: coupon }
}

export async function useCoupon(couponId, orderId) {
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  const coupon = coupons.find(c => c.id === couponId)
  if (!coupon) return { code: 1, message: '优惠券不存在', data: null }
  if (coupon.status !== 'claimed' && coupon.status !== 'available') return { code: 1, message: '优惠券不可使用', data: null }

  coupon.status = 'used'
  coupon.usedAt = new Date().toLocaleString('zh-CN')
  coupon.usedOrderId = orderId
  setStorage(STORAGE_KEYS.COUPONS, coupons)
  return { code: 0, message: '优惠券已使用', data: coupon }
}

export async function autoIssueChainCoupon(chainId) {
  const coupons = getStorage(STORAGE_KEYS.COUPONS, [])
  const coupon = coupons.find(c => c.chainId === chainId && c.status === 'available')
  if (!coupon) return { code: 0, message: '无可用优惠券', data: null }

  coupon.status = 'claimed'
  coupon.claimedAt = new Date().toLocaleString('zh-CN')
  setStorage(STORAGE_KEYS.COUPONS, coupons)
  return { code: 0, message: '产业链优惠券已发放', data: coupon }
}

export function calculateDiscount(coupon, amount) {
  if (!coupon) return 0
  if (coupon.discountType === 'percent') {
    return Math.round((amount * (1 - coupon.discountValue)) * 100) / 100
  }
  if (coupon.discountType === 'fixed') {
    return Math.min(coupon.discountValue, amount)
  }
  return 0
}
