import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCurrentUser, loginAsGuest, logoutUser } from '../api/localAuth.js'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)

  async function loadUser() {
    const res = await getCurrentUser()
    if (res.code === 0) currentUser.value = res.data
  }

  async function loginAsGuestAction(nickname) {
    const res = await loginAsGuest(nickname)
    if (res.code === 0) currentUser.value = res.data
    return res
  }

  async function logout() {
    await logoutUser()
    currentUser.value = null
  }

  return { currentUser, loadUser, loginAsGuestAction, logout }
})
