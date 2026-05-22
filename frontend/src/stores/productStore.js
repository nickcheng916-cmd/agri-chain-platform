import { defineStore } from 'pinia'
import { ref } from 'vue'
import * as productApi from '../api/localProducts.js'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const currentProduct = ref(null)
  const chainNodes = ref([])

  const categories = ref([
    { key: 'all', name: '全部' },
    { key: 'seed', name: '源头农资' },
    { key: 'fresh', name: '田间生鲜' },
    { key: 'primary', name: '初加工' },
    { key: 'deep', name: '深加工' },
    { key: 'peripheral', name: '配套周边' },
    { key: 'combo', name: '组合套餐' }
  ])

  async function loadProducts(params = {}) {
    const res = await productApi.getProducts(params)
    if (res.code === 0) products.value = res.data
    return res
  }

  async function loadProductById(id) {
    const res = await productApi.getProductById(id)
    if (res.code === 0) currentProduct.value = res.data
    return res
  }

  async function loadChainNodes(chainId) {
    const res = await productApi.getChainNodes(chainId)
    if (res.code === 0) chainNodes.value = res.data
    return res
  }

  return { products, currentProduct, chainNodes, categories, loadProducts, loadProductById, loadChainNodes }
})
