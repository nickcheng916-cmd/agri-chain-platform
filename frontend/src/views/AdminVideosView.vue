<template>
  <div class="admin-videos">
    <div class="page-header">
      <h2>视频管理</h2>
      <select v-model="selectedChain" class="form-input" style="max-width:220px" @change="loadData">
        <option value="">全部产业链</option>
        <option value="chain-potato">高原土豆产业链</option>
        <option value="chain-apple">山地苹果产业链</option>
        <option value="chain-corn">甜玉米产业链</option>
      </select>
    </div>

    <!-- 编辑弹窗 -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>编辑节点信息</h3>
          <button class="modal-close" @click="showForm = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">节点名称</label>
            <input v-model="form.name" class="form-input" />
          </div>
          <div class="form-group">
            <label class="form-label">节点说明</label>
            <textarea v-model="form.desc" class="form-input" rows="3"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">视频 URL</label>
            <input v-model="form.videoUrl" class="form-input" placeholder="输入视频地址" />
          </div>
          <div class="form-group">
            <label class="form-label">相关商品 ID（逗号分隔）</label>
            <input v-model="form.relatedProductIdsStr" class="form-input" placeholder="p-potato-001,p-potato-002" />
          </div>
          <div class="form-actions">
            <button class="btn btn-ghost" @click="showForm = false">取消</button>
            <button class="btn btn-primary" @click="handleSave">保存</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 视频列表 -->
    <div class="video-list" v-if="nodes.length > 0">
      <div v-for="node in nodes" :key="node.id" class="video-card">
        <div class="video-info">
          <div class="video-chain">{{ node.chainName }}</div>
          <div class="video-name">{{ node.name }}</div>
          <div class="video-meta">第 {{ node.order }} 环节 · {{ node.example }}</div>
          <div class="video-desc">{{ node.desc?.slice(0, 80) }}...</div>
          <div class="video-url" v-if="node.videoUrl">
            <a :href="node.videoUrl" target="_blank">{{ node.videoUrl.slice(0, 50) }}...</a>
          </div>
        </div>
        <div class="video-actions">
          <button class="btn btn-outline btn-sm" @click="openForm(node)">编辑</button>
        </div>
      </div>
    </div>
    <div v-else class="mt-16">
      <p style="color:var(--color-text-muted)">暂无视频节点数据</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getChainNodes, updateChainNode } from '../api/localProducts.js'

const nodes = ref([])
const selectedChain = ref('')
const showForm = ref(false)
const editId = ref(null)
const form = ref({})

onMounted(loadData)

async function loadData() {
  const res = await getChainNodes(selectedChain.value || undefined)
  if (res.code === 0) nodes.value = res.data
}

function openForm(node) {
  editId.value = node.id
  form.value = {
    ...node,
    relatedProductIdsStr: (node.relatedProductIds || []).join(',')
  }
  showForm.value = true
}

async function handleSave() {
  const patch = {
    name: form.value.name,
    desc: form.value.desc,
    videoUrl: form.value.videoUrl,
    relatedProductIds: form.value.relatedProductIdsStr.split(',').map(s => s.trim()).filter(Boolean)
  }
  await updateChainNode(editId.value, patch)
  showForm.value = false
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

.video-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.video-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 16px 20px;
  box-shadow: var(--shadow-card);
}

.video-chain {
  font-size: 12px;
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: 4px;
}

.video-name {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
}

.video-meta {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-top: 2px;
}

.video-desc {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: 6px;
  line-height: 1.5;
}

.video-url {
  margin-top: 4px;
}

.video-url a {
  font-size: 11px;
  color: var(--color-info);
  word-break: break-all;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 16px;
}

@media (max-width: 768px) {
  .video-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>
