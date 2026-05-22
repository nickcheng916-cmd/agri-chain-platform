import { STORAGE_KEYS, getStorage, setStorage } from './storage.js'

export async function getLiveSchedules() {
  const schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  return { code: 0, message: 'ok', data: schedules }
}

export async function getLiveScheduleById(id) {
  const schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  const schedule = schedules.find(s => s.id === id) || null
  if (!schedule) return { code: 1, message: '直播排班不存在', data: null }
  return { code: 0, message: 'ok', data: schedule }
}

export async function reserveLiveScene(scheduleId, sceneText) {
  const reservations = getStorage(STORAGE_KEYS.LIVE_RESERVATIONS, [])
  reservations.push({
    id: 'reserve-' + Date.now(),
    scheduleId,
    sceneText,
    createdAt: new Date().toLocaleString('zh-CN')
  })
  setStorage(STORAGE_KEYS.LIVE_RESERVATIONS, reservations)

  // 更新预约数
  const schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  const schedule = schedules.find(s => s.id === scheduleId)
  if (schedule) {
    schedule.reservedCount = (schedule.reservedCount || 0) + 1
    setStorage(STORAGE_KEYS.LIVE_SCHEDULES, schedules)
  }

  return { code: 0, message: '预约成功', data: null }
}

export async function getReservations() {
  const reservations = getStorage(STORAGE_KEYS.LIVE_RESERVATIONS, [])
  return { code: 0, message: 'ok', data: reservations }
}

export async function updateLiveSchedule(id, patch) {
  const schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  const index = schedules.findIndex(s => s.id === id)
  if (index === -1) return { code: 1, message: '排班不存在', data: null }
  schedules[index] = { ...schedules[index], ...patch, id }
  setStorage(STORAGE_KEYS.LIVE_SCHEDULES, schedules)
  return { code: 0, message: '更新成功', data: schedules[index] }
}

export async function createLiveSchedule(payload) {
  const schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  payload.id = 'live-' + Date.now()
  payload.reservedCount = 0
  payload.status = payload.status || 'scheduled'
  schedules.push(payload)
  setStorage(STORAGE_KEYS.LIVE_SCHEDULES, schedules)
  return { code: 0, message: '排班创建成功', data: payload }
}

export async function deleteLiveSchedule(id) {
  let schedules = getStorage(STORAGE_KEYS.LIVE_SCHEDULES, [])
  const index = schedules.findIndex(s => s.id === id)
  if (index === -1) return { code: 1, message: '排班不存在', data: null }
  schedules.splice(index, 1)
  setStorage(STORAGE_KEYS.LIVE_SCHEDULES, schedules)
  return { code: 0, message: '删除成功', data: null }
}
