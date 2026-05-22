<template>
  <div class="admin-products">
    <div class="page-header">
      <h2>商品管理</h2>
      <button class="btn btn-primary btn-sm" @click="openForm()">+ 新增商品</button>
    </div>

    <!-- 编辑/新增表单弹窗 -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal-content form-modal">
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑商品' : '新增商品' }}</h3>
          <button class="modal-close" @click="showForm = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">商品名称 *</label>
              <input v-model="form.title" class="form-input" placeholder="商品名称" />
            </div>
            <div class="form-group">
              <label class="form-label">副标题</label>
              <input v-model="form.subtitle" class="form-input" placeholder="副标题" />
            </div>
            <div class="form-group">
              <label class="form-label">分类</label>
              <select v-model="form.category" class="form-input">
                <option value="seed">源头农资</option>
                <option value="fresh">田间生鲜</option>
                <option value="primary">初加工</option>
                <option value="deep">深加工</option>
                <option value="peripheral">配套周边</option>
                <option value="combo">组合套餐</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">产业链 ID</label>
              <select v-model="form.chainId" class="form-input">
                <option value="chain-potato">高原土豆产业链</option>
                <option value="chain-apple">山地苹果产业链</option>
                <option value="chain-corn">甜玉米产业链</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">产业链节点</label>
              <select v-model="form.chainNodeType" class="form-input">
                <option value="seed">源头农资端</option>
                <option value="fresh">田间生鲜端</option>
                <option value="primary">初加工端</option>
                <option value="deep">深加工端</option>
                <option value="peripheral">配套周边端</option>
                <option value="combo">终端组合端</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">产地</label>
              <input v-model="form.origin" class="form-input" placeholder="产地" />
            </div>
            <div class="form-group">
              <label class="form-label">商户名称</label>
              <input v-model="form.merchantName" class="form-input" placeholder="商户名称" />
            </div>
            <div class="form-group">
              <label class="form-label">价格 *</label>
              <input v-model.number="form.price" type="number" class="form-input" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label class="form-label">原价</label>
              <input v-model.number="form.originalPrice" type="number" class="form-input" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label class="form-label">库存</label>
              <input v-model.number="form.stock" type="number" class="form-input" placeholder="0" />
            </div>
            <div class="form-group full-width">
              <label class="form-label">封面图地址</label>
              <input v-model="form.cover" class="form-input" placeholder="/images/product-potato.svg" />
            </div>
            <div class="form-group full-width">
              <label class="form-label">商品说明</label>
              <textarea v-model="form.description" class="form-input" rows="2" placeholder="商品说明"></textarea>
            </div>
          </div>
          <div class="form-actions">
            <button class="btn btn-ghost" @click="showForm = false">取消</button>
            <button class="btn btn-primary" @click="handleSubmit">{{ isEdit ? '保存修改' : '创建商品' }}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 商品列表 -->
    <AdminTable :columns="columns" :data="products" emptyText="暂无商品">
      <template #status="{ row }">
        <button
          class="btn btn-sm"
          :class="row.status === 'on' ? 'btn-ghost' : 'btn-outline'"
          @click="handleToggle(row.id)"
        >{{ row.status === 'on' ? '上架中' : '已下架' }}</button>
      </template>
      <template #price="{ value }">¥{{ value }}</template>
      <template #actions="{ row }">
        <div class="table-actions">
          <button class="btn btn-ghost btn-sm" @click="openForm(row)">编辑</button>
          <button class="btn btn-ghost btn-sm" style="color:var(--color-danger)" @click="handleDelete(row.id)">删除</button>
        </div>
      </template>
    </AdminTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProducts, createProduct, updateProduct, deleteProduct, toggleProductStatus } from '../api/localProducts.js'
import AdminTable from '../components/admin/AdminTable.vue'

const products = ref([])
const showForm = ref(false)
const isEdit = ref(false)
const editId = ref(null)
const form = ref(getEmptyForm())

function getEmptyForm() {
  return {
    title: '', subtitle: '', category: 'fresh',
    chainId: 'chain-potato', chainNodeType: 'fresh',
    origin: '', merchantName: '', merchantId: '',
    price: 0, originalPrice: 0, stock: 100,
    cover: '', description: '', status: 'on'
  }
}

const columns = [
  { key: 'title', label: '商品名称', width: '200px' },
  { key: 'categoryName', label: '分类', width: '100px' },
  { key: 'origin', label: '产地', width: '140px' },
  { key: 'price', label: '价格', width: '80px' },
  { key: 'stock', label: '库存', width: '60px' },
  { key: 'sales', label: '销量', width: '60px' },
  { key: 'status', label: '状态', width: '80px' },
  { key: 'actions', label: '操作', width: '140px' }
]

onMounted(loadData)

async function loadData() {
  const res = await getProducts()
  if (res.code === 0) products.value = res.data
}

function openForm(product = null) {
  if (product) {
    isEdit.value = true
    editId.value = product.id
    form.value = { ...product }
  } else {
    isEdit.value = false
    editId.value = null
    form.value = getEmptyForm()
  }
  showForm.value = true
}

async function handleSubmit() {
  if (!form.value.title) return alert('请输入商品名称')
  if (!form.value.price || form.value.price <= 0) return alert('请输入有效价格')

  const categoryNames = {
    seed: '源头农资', fresh: '田间生鲜', primary: '初加工',
    deep: '深加工', peripheral: '配套周边', combo: '组合套餐'
  }
  const chainNames = {
    'chain-potato': '高原土豆产业链',
    'chain-apple': '山地苹果产业链',
    'chain-corn': '甜玉米产业链'
  }
  form.value.categoryName = categoryNames[form.value.category] || form.value.category
  form.value.chainName = chainNames[form.value.chainId] || form.value.chainId

  if (isEdit.value) {
    await updateProduct(editId.value, form.value)
  } else {
    await createProduct(form.value)
  }
  showForm.value = false
  await loadData()
}

async function handleToggle(id) {
  await toggleProductStatus(id)
  await loadData()
}

async function handleDelete(id) {
  if (!confirm('确定删除此商品？')) return
  await deleteProduct(id)
  await loadData()
}
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.page-header h2 {
  font-size: 18px;
  font-weight: 700;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-grid .full-width {
  grid-column: 1 / -1;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border-light);
}

.form-modal {
  max-width: 640px;
}

.table-actions {
  display: flex;
  gap: 4px;
}
</style>
