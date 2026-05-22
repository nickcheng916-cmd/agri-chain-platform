<template>
  <div class="toast-container">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      class="toast-message"
      :class="'toast-' + toast.type"
    >
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup>
import { reactive, provide } from 'vue'

const toasts = reactive([])
let nextId = 0

function show(message, type = 'success', duration = 2500) {
  const id = nextId++
  toasts.push({ id, message, type })
  setTimeout(() => {
    const index = toasts.findIndex(t => t.id === id)
    if (index > -1) toasts.splice(index, 1)
  }, duration)
}

provide('toast', { show })
</script>
