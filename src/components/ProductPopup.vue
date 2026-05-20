<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="dialog-mask glass-overlay" @click.self="close">
        <transition name="zoom">
          <div v-if="modelValue" class="product-popup">
            <button class="popup-close" @click="close">&times;</button>

            <div class="popup-grid">
              <!-- Left: Image Gallery -->
              <div class="popup-gallery">
                <div class="gallery-main">
                  <div class="gallery-placeholder">
                    <el-icon :size="64" color="#e2e8f0"><Picture /></el-icon>
                  </div>

                  <button
                    v-if="product.images && product.images.length > 1"
                    class="gallery-arrow gallery-prev"
                    @click="prevImage"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <button
                    v-if="product.images && product.images.length > 1"
                    class="gallery-arrow gallery-next"
                    @click="nextImage"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>

                <div
                  v-if="product.images && product.images.length > 1"
                  class="gallery-dots"
                >
                  <span
                    v-for="(_, idx) in product.images"
                    :key="idx"
                    class="gallery-dot"
                    :class="{ active: idx === imageIndex }"
                    @click="imageIndex = idx"
                  />
                </div>
              </div>

              <!-- Right: Product Info -->
              <div class="popup-info">
                <span class="product-id">ID: {{ product.id }}</span>

                <div v-if="product.rush" class="rush-badge">
                  <span class="rush-icon">🔥</span>
                  <span>RUSH</span>
                  <span class="rush-timer">{{ product.rushTime || '02:30:00' }}</span>
                </div>

                <h2 class="product-name serif-title">{{ product.name }}</h2>

                <div
                  v-if="product.description"
                  class="product-desc"
                  v-html="product.description"
                />

                <div class="product-price-section">
                  <span class="current-price">
                    ¥{{ (product.price || 0).toLocaleString() }}
                  </span>
                  <span v-if="product.originalPrice" class="original-price">
                    ¥{{ product.originalPrice.toLocaleString() }}
                  </span>
                </div>

                <div class="popup-actions">
                  <el-button class="buy-btn" size="large">
                    立即购买
                  </el-button>
                  <el-button size="large" plain>
                    加入购物车
                  </el-button>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref } from 'vue'
import { Picture } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: Boolean,
  product: {
    type: Object,
    default: () => ({
      id: '',
      name: '',
      description: '',
      price: 0,
      originalPrice: 0,
      images: [],
      rush: false,
      rushTime: '',
    }),
  },
})

const emit = defineEmits(['update:modelValue'])

const imageIndex = ref(0)

function close() {
  emit('update:modelValue', false)
}

function nextImage() {
  if (!props.product.images) return
  imageIndex.value = (imageIndex.value + 1) % props.product.images.length
}

function prevImage() {
  if (!props.product.images) return
  imageIndex.value =
    (imageIndex.value - 1 + props.product.images.length) %
    props.product.images.length
}
</script>

<style scoped>
.dialog-mask {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.2s ease-out;
}

.product-popup {
  background: var(--color-white);
  border-radius: var(--radius-modal);
  width: 95%;
  max-width: 1600px;
  max-height: 85vh;
  overflow-y: auto;
  position: relative;
  animation: zoomIn 0.3s ease-out;
  box-shadow: var(--shadow-card-hover);
}

.popup-close {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  z-index: 10;
  background: none;
  border: none;
  font-size: 2rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.popup-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  padding: 2rem;
}

/* Gallery */
.popup-gallery {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.gallery-main {
  position: relative;
  aspect-ratio: 1;
  background: var(--color-bg);
  border-radius: var(--radius-card);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
}

.gallery-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-card);
}

.gallery-prev { left: 0.75rem; }
.gallery-next { right: 0.75rem; }

.gallery-dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
}

.gallery-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-border);
  cursor: pointer;
}

.gallery-dot.active {
  background: var(--color-gold-accent);
}

/* Info */
.popup-info {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
}

.product-id {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  background: var(--color-bg);
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-btn);
  width: fit-content;
}

.rush-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--color-red);
  color: #fff;
  padding: 0.35rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 600;
  width: fit-content;
  animation: flash-blink 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.product-name {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-navy);
  line-height: 1.3;
}

.product-desc {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.6;
}

.product-price-section {
  display: flex;
  align-items: baseline;
  gap: 1rem;
}

.current-price {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--color-red);
}

.original-price {
  font-size: 1rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.popup-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.buy-btn {
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  color: #fff !important;
  flex: 1;
}

@media (max-width: 768px) {
  .popup-grid {
    grid-template-columns: 1fr;
  }
  .product-popup {
    max-height: 95vh;
  }
}
</style>
