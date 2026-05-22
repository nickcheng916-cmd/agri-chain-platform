<template>
  <div id="app-root">
    <AppHeader v-if="!isAdminRoute" />
    <div class="main-content" :class="{ 'admin-content': isAdminRoute }">
      <router-view />
    </div>
    <AppFooter v-if="!isAdminRoute" />
    <BottomNav v-if="!isAdminRoute" />
    <ToastMessage />
    <ConfirmDialog />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import BottomNav from './components/layout/BottomNav.vue'
import ToastMessage from './components/common/ToastMessage.vue'
import ConfirmDialog from './components/common/ConfirmDialog.vue'

const route = useRoute()

const isAdminRoute = computed(() => {
  return route.path.startsWith('/admin')
})
</script>

<style scoped>
#app-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.admin-content {
  padding-top: 0;
  flex: 1;
}
</style>
