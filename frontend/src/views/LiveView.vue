<template>
  <div class="live-view">
    <div class="page-container">
      <h2 class="page-title">📹 实景直播专区</h2>
      <p class="page-desc">
        直播只负责真实展示，购物回到商品页完成。我们希望用户先看见真实产地，再理性选择商品。
      </p>

      <!-- 直播排班列表 -->
      <div class="mt-16" v-if="schedules.length > 0">
        <div class="live-grid">
          <LiveScheduleCard v-for="s in schedules" :key="s.id" :schedule="s" />
        </div>
      </div>
      <EmptyState v-else title="暂无直播排班" icon="📡" />

      <!-- 反向预约生产场景 -->
      <div class="mt-24 reserve-section">
        <h3 class="section-title">💡 我想看...</h3>
        <p class="section-subtitle">告诉我们您想看到的生产场景，我们会安排直播排班</p>
        <div class="reserve-form">
          <textarea
            v-model="sceneText"
            class="form-input"
            rows="3"
            placeholder="例如：我想看土豆采挖后的分拣过程"
          />
          <div class="reserve-actions">
            <select v-model="selectedScheduleId" class="form-input">
              <option value="">选择相关直播</option>
              <option v-for="s in schedules" :key="s.id" :value="s.id">
                {{ s.title }}
              </option>
            </select>
            <button class="btn btn-primary" @click="handleReserveScene" :disabled="!sceneText.trim()">
              提交预约
            </button>
          </div>
        </div>
      </div>

      <!-- 我的预约记录 -->
      <div class="mt-24" v-if="reservations.length > 0">
        <h3 class="section-title">📋 我的预约记录</h3>
        <div class="reservation-list">
          <div v-for="r in reservations" :key="r.id" class="reservation-item">
            <div class="reserve-text">{{ r.sceneText }}</div>
            <div class="reserve-time">{{ r.createdAt }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getLiveSchedules, reserveLiveScene, getReservations } from '../api/localLive.js'
import LiveScheduleCard from '../components/live/LiveScheduleCard.vue'
import EmptyState from '../components/common/EmptyState.vue'

const schedules = ref([])
const reservations = ref([])
const sceneText = ref('')
const selectedScheduleId = ref('')

onMounted(async () => {
  const [scheduleRes, reserveRes] = await Promise.all([
    getLiveSchedules(),
    getReservations()
  ])
  if (scheduleRes.code === 0) schedules.value = scheduleRes.data
  if (reserveRes.code === 0) reservations.value = reserveRes.data
})

async function handleReserveScene() {
  if (!sceneText.value.trim()) return
  const res = await reserveLiveScene(selectedScheduleId.value || 'general', sceneText.value.trim())
  if (res.code === 0) {
    alert('生产场景预约成功！我们会尽快安排直播。')
    sceneText.value = ''
    selectedScheduleId.value = ''
    const reserveRes = await getReservations()
    if (reserveRes.code === 0) reservations.value = reserveRes.data
  } else {
    alert(res.message)
  }
}
</script>

<style scoped>
.page-title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.page-desc {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.6;
  padding: 14px 18px;
  background: rgba(63, 143, 70, 0.06);
  border-radius: var(--radius-small);
  border-left: 4px solid var(--color-success);
}

.section-subtitle {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-top: -8px;
  margin-bottom: 16px;
}

.live-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .live-grid {
    grid-template-columns: 1fr;
  }
}

.reserve-section {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 24px;
  box-shadow: var(--shadow-card);
}

.reserve-form {
  margin-top: 8px;
}

.reserve-actions {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.reserve-actions .form-input {
  flex: 1;
}

.reserve-actions select {
  max-width: 300px;
}

.reservation-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reservation-item {
  background: var(--color-card);
  border-radius: var(--radius-small);
  padding: 14px 16px;
  box-shadow: var(--shadow-card);
}

.reserve-text {
  font-size: 14px;
  color: var(--color-text);
  margin-bottom: 4px;
}

.reserve-time {
  font-size: 12px;
  color: var(--color-text-light);
}
</style>
