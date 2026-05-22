export function formatPrice(price) {
  if (typeof price !== 'number' || isNaN(price)) return '0.00'
  return price.toFixed(2)
}

export function formatSales(sales) {
  if (sales >= 10000) return (sales / 10000).toFixed(1) + '万'
  if (sales >= 1000) return (sales / 1000).toFixed(1) + 'k'
  return String(sales)
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  return dateStr
}

export function formatDiscount(coupon) {
  if (!coupon) return ''
  if (coupon.discountType === 'percent') {
    return (coupon.discountValue * 10).toFixed(1) + '折'
  }
  if (coupon.discountType === 'fixed') {
    return '满' + coupon.threshold + '减' + coupon.discountValue
  }
  return ''
}

export function formatCouponValue(coupon) {
  if (!coupon) return ''
  if (coupon.discountType === 'percent') {
    return coupon.discountValue * 10 + '折'
  }
  if (coupon.discountType === 'fixed') {
    return '¥' + coupon.discountValue
  }
  return ''
}

export const orderStatusMap = {
  pending: '待支付',
  paid: '已支付',
  shipped: '已发货',
  completed: '已完成',
  cancelled: '已取消'
}

export function getOrderStatusLabel(status) {
  return orderStatusMap[status] || status
}

export function getOrderStatusColor(status) {
  const map = {
    pending: 'var(--color-warning)',
    paid: 'var(--color-info)',
    shipped: 'var(--color-secondary)',
    completed: 'var(--color-success)',
    cancelled: 'var(--color-text-muted)'
  }
  return map[status] || 'var(--color-text-muted)'
}
