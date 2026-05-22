import { STORAGE_KEYS, getStorage, setStorage, removeStorage } from './storage.js'

export async function loginAsGuest(nickname) {
  if (!nickname || !nickname.trim()) {
    return { code: 1, message: '请输入昵称', data: null }
  }
  const user = {
    id: 'user-guest-' + Date.now(),
    nickname: nickname.trim(),
    type: 'guest',
    loginAt: new Date().toISOString()
  }
  setStorage(STORAGE_KEYS.CURRENT_USER, user)
  return { code: 0, message: '登录成功', data: user }
}

export async function logoutUser() {
  removeStorage(STORAGE_KEYS.CURRENT_USER)
  return { code: 0, message: '已退出登录', data: null }
}

export async function getCurrentUser() {
  const user = getStorage(STORAGE_KEYS.CURRENT_USER, null)
  return { code: 0, message: 'ok', data: user }
}

export async function adminLogin(username, password) {
  if (username === 'admin' && password === 'admin123') {
    const session = {
      username: 'admin',
      role: 'admin',
      loginAt: new Date().toISOString()
    }
    setStorage(STORAGE_KEYS.ADMIN_SESSION, session)
    return { code: 0, message: '管理员登录成功', data: session }
  }
  return { code: 1, message: '账号或密码错误', data: null }
}

export async function adminLogout() {
  removeStorage(STORAGE_KEYS.ADMIN_SESSION)
  return { code: 0, message: '已退出后台', data: null }
}

export async function getAdminSession() {
  const session = getStorage(STORAGE_KEYS.ADMIN_SESSION, null)
  return { code: 0, message: 'ok', data: session }
}
