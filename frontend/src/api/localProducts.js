import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'

export async function getProducts(params = {}) {
  let products = getStorage(STORAGE_KEYS.PRODUCTS, [])

  if (params.category && params.category !== 'all') {
    products = products.filter(p => p.category === params.category)
  }
  if (params.chainId) {
    products = products.filter(p => p.chainId === params.chainId)
  }
  if (params.chainNodeType) {
    products = products.filter(p => p.chainNodeType === params.chainNodeType)
  }
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    products = products.filter(p =>
      p.title.toLowerCase().includes(kw) ||
      p.origin.toLowerCase().includes(kw) ||
      p.merchantName.toLowerCase().includes(kw) ||
      (p.description && p.description.toLowerCase().includes(kw))
    )
  }
  if (params.status) {
    products = products.filter(p => p.status === params.status)
  }

  return { code: 0, message: 'ok', data: products }
}

export async function getProductById(id) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const product = products.find(p => p.id === id) || null
  if (!product) return { code: 1, message: '商品不存在', data: null }
  return { code: 0, message: 'ok', data: product }
}

export async function getProductsByChainId(chainId) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const filtered = products.filter(p => p.chainId === chainId && p.status === 'on')
  return { code: 0, message: 'ok', data: filtered }
}

export async function getProductsByNodeType(chainId, nodeType) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const filtered = products.filter(p => p.chainId === chainId && p.chainNodeType === nodeType && p.status === 'on')
  return { code: 0, message: 'ok', data: filtered }
}

export async function createProduct(product) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  product.id = product.id || ('p-' + Date.now())
  product.createdAt = new Date().toLocaleString('zh-CN')
  product.sales = 0
  product.status = product.status || 'on'
  products.push(product)
  setStorage(STORAGE_KEYS.PRODUCTS, products)
  return { code: 0, message: '商品创建成功', data: product }
}

export async function updateProduct(id, patch) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return { code: 1, message: '商品不存在', data: null }
  products[index] = { ...products[index], ...patch, id }
  setStorage(STORAGE_KEYS.PRODUCTS, products)
  return { code: 0, message: '更新成功', data: products[index] }
}

export async function deleteProduct(id) {
  let products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const index = products.findIndex(p => p.id === id)
  if (index === -1) return { code: 1, message: '商品不存在', data: null }
  products.splice(index, 1)
  setStorage(STORAGE_KEYS.PRODUCTS, products)
  return { code: 0, message: '删除成功', data: null }
}

export async function toggleProductStatus(id) {
  const products = getStorage(STORAGE_KEYS.PRODUCTS, [])
  const product = products.find(p => p.id === id)
  if (!product) return { code: 1, message: '商品不存在', data: null }
  product.status = product.status === 'on' ? 'off' : 'on'
  setStorage(STORAGE_KEYS.PRODUCTS, products)
  return { code: 0, message: '状态更新成功', data: product }
}

export async function getChainNodes(chainId) {
  const nodes = getStorage(STORAGE_KEYS.CHAIN_NODES, [])
  if (chainId) {
    const filtered = nodes.filter(n => n.chainId === chainId).sort((a, b) => a.order - b.order)
    return { code: 0, message: 'ok', data: filtered }
  }
  return { code: 0, message: 'ok', data: nodes }
}

export async function getChainNodeById(id) {
  const nodes = getStorage(STORAGE_KEYS.CHAIN_NODES, [])
  const node = nodes.find(n => n.id === id) || null
  return { code: 0, message: 'ok', data: node }
}

export async function updateChainNode(id, patch) {
  const nodes = getStorage(STORAGE_KEYS.CHAIN_NODES, [])
  const index = nodes.findIndex(n => n.id === id)
  if (index === -1) return { code: 1, message: '节点不存在', data: null }
  nodes[index] = { ...nodes[index], ...patch, id }
  setStorage(STORAGE_KEYS.CHAIN_NODES, nodes)
  return { code: 0, message: '更新成功', data: nodes[index] }
}
