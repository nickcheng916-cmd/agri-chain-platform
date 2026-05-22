import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'
import { getProductById } from './localProducts.js'

export async function getCart() {
  const cart = getStorage(STORAGE_KEYS.CART, [])
  const items = []
  for (const item of cart) {
    const res = await getProductById(item.productId)
    if (res.code === 0 && res.data) {
      items.push({
        ...item,
        product: res.data,
        subtotal: res.data.price * item.quantity
      })
    }
  }
  return { code: 0, message: 'ok', data: items }
}

export async function addToCart(productId, quantity = 1) {
  const res = await getProductById(productId)
  if (res.code !== 0) return res
  const product = res.data
  if (product.stock < 1) return { code: 1, message: '商品已售罄', data: null }

  const cart = getStorage(STORAGE_KEYS.CART, [])
  const existing = cart.find(c => c.productId === productId)

  if (existing) {
    if (existing.quantity + quantity > product.stock) {
      return { code: 1, message: '库存不足', data: null }
    }
    existing.quantity += quantity
  } else {
    if (quantity > product.stock) {
      return { code: 1, message: '库存不足', data: null }
    }
    cart.push({ productId, quantity, addedAt: new Date().toISOString() })
  }

  setStorage(STORAGE_KEYS.CART, cart)
  return { code: 0, message: '已加入购物车', data: null }
}

export async function updateCartItem(productId, quantity) {
  if (quantity < 1) return { code: 1, message: '数量不能小于1', data: null }

  const res = await getProductById(productId)
  if (res.code !== 0) return res
  if (quantity > res.data.stock) return { code: 1, message: '库存不足', data: null }

  const cart = getStorage(STORAGE_KEYS.CART, [])
  const item = cart.find(c => c.productId === productId)
  if (!item) return { code: 1, message: '商品不在购物车中', data: null }

  item.quantity = quantity
  setStorage(STORAGE_KEYS.CART, cart)
  return { code: 0, message: '已更新', data: null }
}

export async function removeFromCart(productId) {
  let cart = getStorage(STORAGE_KEYS.CART, [])
  cart = cart.filter(c => c.productId !== productId)
  setStorage(STORAGE_KEYS.CART, cart)
  return { code: 0, message: '已移除', data: null }
}

export async function clearCart() {
  setStorage(STORAGE_KEYS.CART, [])
  return { code: 0, message: '购物车已清空', data: null }
}

export async function getCartSummary() {
  const res = await getCart()
  if (res.code !== 0) return res
  const items = res.data
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.subtotal, 0)
  const chainIds = [...new Set(items.map(i => i.product?.chainId).filter(Boolean))]
  return {
    code: 0,
    message: 'ok',
    data: {
      items,
      totalQuantity,
      totalPrice,
      chainIds
    }
  }
}
