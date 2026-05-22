import { defineStore } from 'pinia'
import { ref } from 'vue'
import { adminLogin, adminLogout, getAdminSession } from '../api/localAuth.js'
import { getDashboardStats, resetAllDemoData } from '../api/localAdmin.js'

export const useAdminStore = defineStore('admin', () => {
  const adminSession = ref(null)
  const stats = ref(null)

  async function login(username, password) {
    const res = await adminLogin(username, password)
    if (res.code === 0) adminSession.value = res.data
    return res
  }

  async function logout() {
    await adminLogout()
    adminSession.value = null
  }

  async function checkSession() {
    const res = await getAdminSession()
    if (res.code === 0) adminSession.value = res.data
    return res
  }

  async function loadStats() {
    const res = await getDashboardStats()
    if (res.code === 0) stats.value = res.data
    return res
  }

  async function resetData() {
    const res = await resetAllDemoData()
    if (res.code === 0) await loadStats()
    return res
  }

  return { adminSession, stats, login, logout, checkSession, loadStats, resetData }
})
