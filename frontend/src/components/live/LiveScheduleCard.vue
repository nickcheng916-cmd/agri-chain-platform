<template>
  <div class="live-card">
    <div class="live-preview">
      <video
        v-if="schedule.previewVideoUrl"
        :src="schedule.previewVideoUrl"
        muted
        preload="metadata"
        :poster="''"
        @error="videoError = true"
      />
      <div v-if="videoError || !schedule.previewVideoUrl" class="preview-placeholder">
        📹 实景直播
      </div>
      <span class="live-status-badge badge-scheduled">定时直播</span>
    </div>
    <div class="live-info">
      <div class="live-title">{{ schedule.title }}</div>
      <div class="live-meta">
        <span>📍 {{ schedule.location }}</span>
        <span>🕐 {{ schedule.timeRange }}</span>
        <span>📅 {{ schedule.weekday }}</span>
      </div>
      <div class="live-meta" style="margin-top:4px">
        <span>🔗 {{ schedule.chainName }}</span>
        <span>📷 {{ schedule.cameraName }}</span>
        <span>👥 已预约 {{ schedule.reservedCount }}</span>
      </div>
      <div class="live-actions">
        <button
          v-if="schedule.allowReserve"
          class="btn btn-primary btn-sm"
          @click="handleReserve"
        >
          📌 预约观看
        </button>
        <router-link
          v-if="schedule.relatedProductId"
          :to="'/product/' + schedule.relatedProductId"
          class="btn btn-outline btn-sm"
        >
          查看相关商品
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import { reserveLiveScene } from '../../api/localLive.js'

const props = defineProps({
  schedule: { type: Object, required: true }
})

const toast = inject('toast')
const videoError = ref(false)

async function handleReserve() {
  const res = await reserveLiveScene(props.schedule.id, '用户预约观看')
  if (res.code === 0) {
    toast.show('直播预约成功', 'success')
  } else {
    toast.show(res.message, 'warning')
  }
}
</script>
