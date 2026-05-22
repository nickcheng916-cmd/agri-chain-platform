<template>
  <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ node.name }}</h3>
        <button class="modal-close" @click="$emit('close')">✕</button>
      </div>
      <div class="modal-body" v-if="node">
        <div class="node-title-section">
          <span class="node-order-badge">第 {{ node.order }} 环节</span>
          <h4 class="node-title">{{ node.title }}</h4>
          <p class="node-desc">{{ node.desc }}</p>
        </div>

        <div class="node-video-section" v-if="node.videoUrl">
          <video
            :src="node.videoUrl"
            controls
            preload="metadata"
            @error="videoError = true"
            :poster="''"
            style="width:100%;border-radius:12px;background:#2f241d;"
          >
            您的浏览器不支持视频播放
          </video>
          <div v-if="videoError" class="video-placeholder">
            <span>🎬</span>
            <p>视频加载中或暂不可用</p>
          </div>
        </div>

        <div class="node-example-section">
          <div class="section-label">示例产品</div>
          <div class="example-text">{{ node.example }}</div>
        </div>

        <div class="node-products-section" v-if="relatedProducts.length > 0">
          <div class="section-label">相关商品</div>
          <div class="related-products">
            <div
              v-for="rp in relatedProducts"
              :key="rp.id"
              class="related-product-item"
              @click="goToProduct(rp.id)"
            >
              <div class="rp-image">
                <img :src="rp.cover" :alt="rp.title" @error="onImgError" />
              </div>
              <div class="rp-info">
                <div class="rp-title">{{ rp.title }}</div>
                <div class="rp-price">¥{{ rp.price }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, inject } from 'vue'
import { useRouter } from 'vue-router'
import { getProductById } from '../../api/localProducts.js'

const props = defineProps({
  node: { type: Object, default: null },
  visible: { type: Boolean, default: false }
})

const emit = defineEmits(['close'])
const router = useRouter()
const toast = inject('toast')
const videoError = ref(false)
const relatedProducts = ref([])

watch(() => props.visible, async (val) => {
  if (val && props.node) {
    videoError.value = false
    relatedProducts.value = []
    if (props.node.relatedProductIds && props.node.relatedProductIds.length) {
      for (const pid of props.node.relatedProductIds) {
        const res = await getProductById(pid)
        if (res.code === 0 && res.data) {
          relatedProducts.value.push(res.data)
        }
      }
    }
  }
})

function goToProduct(id) {
  emit('close')
  router.push('/product/' + id)
}

function onImgError(e) {
  e.target.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff3df"/><text x="30" y="35" font-size="20" text-anchor="middle">📦</text></svg>')
}
</script>

<style scoped>
.node-title-section {
  margin-bottom: 20px;
}

.node-order-badge {
  display: inline-block;
  padding: 2px 10px;
  background: rgba(225, 37, 27, 0.08);
  color: var(--color-primary);
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
}

.node-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
}

.node-desc {
  font-size: 14px;
  color: var(--color-text-muted);
  line-height: 1.7;
}

.node-video-section {
  margin-bottom: 20px;
  border-radius: 12px;
  overflow: hidden;
}

.video-placeholder {
  width: 100%;
  aspect-ratio: 16/9;
  background: #2f241d;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.6);
}

.video-placeholder span {
  font-size: 40px;
  margin-bottom: 8px;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.example-text {
  font-size: 13px;
  color: var(--color-text-muted);
  padding: 10px 14px;
  background: var(--color-bg-soft);
  border-radius: 8px;
}

.related-products {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.related-product-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 10px;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.related-product-item:hover {
  background: var(--color-bg-soft);
}

.rp-image {
  width: 56px;
  height: 56px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-bg-soft);
}

.rp-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rp-info {
  flex: 1;
  min-width: 0;
}

.rp-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.rp-price {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-price);
  margin-top: 4px;
}
</style>
