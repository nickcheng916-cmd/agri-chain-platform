<template>
  <div v-if="state.visible" class="modal-overlay confirm-dialog" @click.self="cancel">
    <div class="modal-content">
      <div class="confirm-body">
        <p>{{ state.message }}</p>
      </div>
      <div class="confirm-actions">
        <button class="btn-cancel" @click="cancel">取消</button>
        <button class="btn-confirm" @click="confirm">确认</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, provide } from 'vue'

const state = reactive({
  visible: false,
  message: '',
  _resolve: null
})

function show(message) {
  return new Promise((resolve) => {
    state.message = message
    state.visible = true
    state._resolve = resolve
  })
}

function confirm() {
  state.visible = false
  if (state._resolve) state._resolve(true)
  state._resolve = null
}

function cancel() {
  state.visible = false
  if (state._resolve) state._resolve(false)
  state._resolve = null
}

provide('confirmDialog', { show })
</script>
