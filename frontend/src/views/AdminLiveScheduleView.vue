<template>
  <div class="admin-live-schedule">
    <div class="page-header">
      <h2>直播排班管理</h2>
      <button class="btn btn-primary btn-sm" @click="openForm()">+ 新增排班</button>
    </div>

    <!-- 用户反向预约 -->
    <div class="mt-16 reservations-section" v-if="reservations.length > 0">
      <h3 class="section-title">📋 用户反向预约内容</h3>
      <div v-for="r in reservations" :key="r.id" class="reserve-item">
        <div class="reserve-text">{{ r.sceneText }}</div>
        <div class="reserve-time">{{ r.createdAt }}</div>
      </div>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal-content form-modal">
        <div class="modal-header">
          <h3>{{ isEdit ? '编辑排班' : '新增排班' }}</h3>
          <button class="modal-close" @click="showForm = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="form-group full-width">
              <label class="form-label">直播标题 *</label>
              <input v-model="form.title" class="form-input" placeholder="直播标题" />
            </div>
            <div class="form-group">
              <label class="form-label">产业链</label>
              <select v-model="form.chainId" class="form-input">
                <option value="chain-potato">高原土豆产业链</option>
                <option value="chain-apple">山地苹果产业链</option>
                <option value="chain-corn">甜玉米产业链</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">产地位置</label>
              <input v-model="form.location" class="form-input" placeholder="产地位置" />
            </div>
            <div class="form-group">
              <label class="form-label">机位名称</label>
              <input v-model="form.cameraName" class="form-input" placeholder="机位名称" />
            </div>
            <div class="form-group">
              <label class="form-label">星期</label>
              <input v-model="form.weekday" class="form-input" placeholder="周一 / 周三" />
            </div>
            <div class="form-group">
              <label class="form-label">时间段</label>
              <input v-model="form.timeRange" class="form-input" placeholder="10:00 - 10:40" />
            </div>
            <div class="form-group">
              <label class="form-label">预览视频 URL</label>
              <input v-model="form.previewVideoUrl" class="form-input" placeholder="视频地址" />
            </div>
            <div class="form-group">
              <label class="form-label">相关商品 ID</label>
              <input v-model="form.relatedProductId" class="form-input" placeholder="p-potato-001" />
            </div>
            <div class="form-group">
              <label class="form-label">允许预约</label>
              <select v-model="form.allowReserve" class="form-input">
                <option :value="true">是</option>
                <option :value="false">否</option>
              </select>
            </div>
          </div>
          <div class="form-actions">
            <button class="btn btn-ghost" @click="showForm = false">取消</button>
            <button class="btn btn-primary" @click="handleSubmit">{{ isEdit ? '保存' : '创建' }}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 排班列表 -->
    <AdminTable :columns="columns" :data="schedules" emptyText="暂无直播排班">
      <template #status="{ row }">
        <span :class="row.status === 'scheduled' ? 'text-success' : 'text-muted'">
          {{ row.status === 'scheduled' ? '已排班' : row.status }}
        </span>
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
import { getLiveSchedules, createLiveSchedule, updateLiveSchedule, deleteLiveSchedule, getReservations } from '../api/localLive.js'
import AdminTable from '../components/admin/AdminTable.vue'

const schedules = ref([])
const reservations = ref([])
const showForm = ref(false)
const isEdit = ref(false)
const editId = ref(null)

const chainNames = { 'chain-potato': '高原土豆产业链', 'chain-apple': '山地苹果产业链', 'chain-corn': '甜玉米产业链' }

const form = ref({
  title: '', chainId: 'chain-potato', location: '', cameraName: '',
  weekday: '', timeRange: '', previewVideoUrl: '', relatedProductId: '',
  allowReserve: true
})

const columns = [
  { key: 'title', label: '直播标题', width: '200px' },
  { key: 'chainName', label: '产业链', width: '140px' },
  { key: 'location', label: '产地', width: '150px' },
  { key: 'weekday', label: '星期', width: '120px' },
  { key: 'timeRange', label: '时间', width: '100px' },
  { key: 'reservedCount', label: '预约数', width: '70px' },
  { key: 'status', label: '状态', width: '70px' },
  { key: 'actions', label: '操作', width: '120px' }
]

onMounted(async () => {
  await loadData()
  const res = await getReservations()
  if (res.code === 0) reservations.value = res.data
})

async function loadData() {
  const res = await getLiveSchedules()
  if (res.code === 0) schedules.value = res.data
}

function openForm(schedule = null) {
  if (schedule) {
    isEdit.value = true
    editId.value = schedule.id
    form.value = { ...schedule }
  } else {
    isEdit.value = false
    editId.value = null
    form.value = { title: '', chainId: 'chain-potato', location: '', cameraName: '', weekday: '', timeRange: '', previewVideoUrl: '', relatedProductId: '', allowReserve: true }
  }
  showForm.value = true
}

async function handleSubmit() {
  if (!form.value.title) return alert('请输入直播标题')
  form.value.chainName = chainNames[form.value.chainId] || form.value.chainId

  if (isEdit.value) {
    await updateLiveSchedule(editId.value, form.value)
  } else {
    await createLiveSchedule(form.value)
  }
  showForm.value = false
  await loadData()
}

async function handleDelete(id) {
  if (!confirm('确定删除？')) return
  await deleteLiveSchedule(id)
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

.form-modal { max-width: 600px; }

.table-actions { display: flex; gap: 4px; }

.reserve-item {
  background: var(--color-card);
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: var(--shadow-card);
  margin-bottom: 8px;
}

.reserve-text { font-size: 14px; color: var(--color-text); }
.reserve-time { font-size: 12px; color: var(--color-text-light); margin-top: 4px; }
</style>
