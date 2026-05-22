<template>
  <div class="admin-merchants">
    <div class="page-header">
      <h2>商户信息管理</h2>
      <button class="btn btn-primary btn-sm" @click="openForm()">+ 新增商户</button>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑商户' : '新增商户' }}</h3>
          <button class="modal-close" @click="showForm = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">商户名称 *</label>
              <input v-model="form.name" class="form-input" placeholder="商户名称" />
            </div>
            <div class="form-group">
              <label class="form-label">联系人</label>
              <input v-model="form.contact" class="form-input" placeholder="联系人" />
            </div>
            <div class="form-group">
              <label class="form-label">地区</label>
              <input v-model="form.region" class="form-input" placeholder="地区" />
            </div>
            <div class="form-group">
              <label class="form-label">类型</label>
              <select v-model="form.type" class="form-input">
                <option value="合作社">合作社</option>
                <option value="个体工商户">个体工商户</option>
                <option value="企业">企业</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label class="form-label">主营产品（逗号分隔）</label>
              <input v-model="form.mainProductsStr" class="form-input" placeholder="产品A,产品B" />
            </div>
          </div>
          <div class="form-actions">
            <button class="btn btn-ghost" @click="showForm = false">取消</button>
            <button class="btn btn-primary" @click="handleSubmit">{{ isEdit ? '保存' : '创建' }}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 商户列表 -->
    <AdminTable :columns="columns" :data="merchants" emptyText="暂无商户">
      <template #mainProducts="{ value }">
        <span>{{ (value || []).join('、') }}</span>
      </template>
      <template #status="{ row }">
        <button
          class="btn btn-sm"
          :class="row.status === 'active' ? 'btn-ghost' : 'btn-outline'"
          @click="handleToggle(row.id)"
        >{{ row.status === 'active' ? '活跃' : '停用' }}</button>
      </template>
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
import { getMerchants, createMerchant, updateMerchant, deleteMerchant, toggleMerchantStatus } from '../api/localMerchants.js'
import AdminTable from '../components/admin/AdminTable.vue'

const merchants = ref([])
const showForm = ref(false)
const isEdit = ref(false)
const editId = ref(null)

const form = ref({
  name: '', contact: '', region: '', type: '合作社',
  mainProductsStr: '', mainProducts: []
})

const columns = [
  { key: 'name', label: '商户名称', width: '180px' },
  { key: 'region', label: '地区', width: '150px' },
  { key: 'type', label: '类型', width: '100px' },
  { key: 'mainProducts', label: '主营产品', width: '200px' },
  { key: 'joinedAt', label: '入驻时间', width: '100px' },
  { key: 'status', label: '状态', width: '70px' },
  { key: 'actions', label: '操作', width: '120px' }
]

onMounted(loadData)

async function loadData() {
  const res = await getMerchants()
  if (res.code === 0) merchants.value = res.data
}

function openForm(merchant = null) {
  if (merchant) {
    isEdit.value = true
    editId.value = merchant.id
    form.value = { ...merchant, mainProductsStr: (merchant.mainProducts || []).join('、') }
  } else {
    isEdit.value = false
    editId.value = null
    form.value = { name: '', contact: '', region: '', type: '合作社', mainProductsStr: '', mainProducts: [] }
  }
  showForm.value = true
}

async function handleSubmit() {
  if (!form.value.name) return alert('请输入商户名称')
  form.value.mainProducts = form.value.mainProductsStr.split(/[、,，]/).map(s => s.trim()).filter(Boolean)

  if (isEdit.value) {
    await updateMerchant(editId.value, form.value)
  } else {
    await createMerchant(form.value)
  }
  showForm.value = false
  await loadData()
}

async function handleToggle(id) {
  await toggleMerchantStatus(id)
  await loadData()
}

async function handleDelete(id) {
  if (!confirm('确定删除此商户？')) return
  await deleteMerchant(id)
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

.page-header h2 { font-size: 18px; font-weight: 700; }

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.form-grid .full-width { grid-column: 1 / -1; }

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--color-border-light);
}

.table-actions { display: flex; gap: 4px; }
</style>
