<template>
  <div class="live-preview-panel">
    <div class="preview-header">
      <span class="preview-badge">正在预览</span>
      <span class="preview-title">{{ schedule.title }}</span>
    </div>
    <div class="preview-video">
      <video
        v-if="schedule.previewVideoUrl"
        :src="schedule.previewVideoUrl"
        controls
        preload="metadata"
        style="width:100%;border-radius:12px;background:#2f241d;"
      >
        您的浏览器不支持视频播放
      </video>
    </div>
    <div class="preview-info">
      <p>📍 {{ schedule.location }}</p>
      <p>🕐 {{ schedule.weekday }} {{ schedule.timeRange }}</p>
      <p>🔗 {{ schedule.chainName }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  schedule: { type: Object, required: true }
})
</script>

<style scoped>
.live-preview-panel {
  background: var(--color-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-border-light);
}

.preview-badge {
  padding: 2px 8px;
  background: var(--color-success);
  color: #fff;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
}

.preview-video {
  padding: 12px;
}

.preview-info {
  padding: 0 16px 14px;
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.8;
}
</style>
