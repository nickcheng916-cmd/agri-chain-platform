<template>
  <button class="btn btn-outline btn-sm" @click="handleReset">
    🔄 重置演示数据
  </button>
</template>

<script setup>
import { inject } from 'vue'
import { clearDemoStorage, initDemoDataIfNeeded } from '../../api/storage'

const toast = inject('toast')
const confirmDialog = inject('confirmDialog')

async function handleReset() {
  const ok = await confirmDialog.show('确定要重置所有演示数据吗？这将清除所有本地数据并恢复初始状态。')
  if (!ok) return
  clearDemoStorage()
  initDemoDataIfNeeded()
  toast.show('演示数据已重置', 'success')
  setTimeout(() => location.reload(), 500)
}
</script>
