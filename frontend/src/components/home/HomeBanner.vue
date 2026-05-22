<template>
  <div class="home-banner">
    <div class="banner-track" :style="{ transform: 'translateX(-' + current * 100 + '%)' }">
      <div class="banner-slide" v-for="(slide, idx) in slides" :key="idx">
        <img :src="slide.image" :alt="slide.title" />
      </div>
    </div>
    <div class="banner-dots">
      <span
        v-for="(_, idx) in slides"
        :key="idx"
        class="dot"
        :class="{ active: idx === current }"
        @click="current = idx"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const BASE_URL = import.meta.env.BASE_URL || '/'

const slides = [
  { image: `${BASE_URL}images/banner-1.svg`, title: '看得见产地，买得到安心' },
  { image: `${BASE_URL}images/banner-2.svg`, title: '直播只负责真实展示' }
]

const current = ref(0)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    current.value = (current.value + 1) % slides.length
  }, 4000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.home-banner {
  position: relative;
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.banner-track {
  display: flex;
  transition: transform 0.5s ease;
}

.banner-slide {
  min-width: 100%;
}

.banner-slide img {
  width: 100%;
  display: block;
}

.banner-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.dot.active {
  background: #fff;
  width: 20px;
  border-radius: 4px;
}
</style>
