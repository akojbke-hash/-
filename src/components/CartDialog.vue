<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="dialog-mask glass-overlay" @click.self="close">
        <transition name="zoom">
          <div v-if="modelValue" class="cart-dialog">
            <!-- Header -->
            <div class="cart-header">
              <h3>购物车</h3>
              <button class="dialog-close" @click="close">&times;</button>
            </div>

            <!-- Loading State -->
            <div v-if="loading" class="cart-loading">
              <div class="spinner" />
              <div class="bounce-dots">
                <span class="bounce-dot" />
                <span class="bounce-dot" />
                <span class="bounce-dot" />
              </div>
            </div>

            <!-- Empty State -->
            <div v-else-if="items.length === 0" class="cart-empty">
              <el-icon :size="64" color="#e2e8f0"><ShoppingCart /></el-icon>
              <p>购物车是空的</p>
              <el-button type="primary" @click="close">去购物</el-button>
            </div>

            <!-- Cart Items -->
            <div v-else class="cart-body">
              <div class="cart-scroll">
                <div v-for="item in items" :key="item.id" class="cart-item">
                  <div class="item-image skeleton" />
                  <div class="item-info">
                    <p class="item-name">{{ item.name }}</p>
                    <p class="item-qty">x{{ item.qty }}</p>
                  </div>
                  <div class="item-right">
                    <span class="item-price">¥{{ item.price.toLocaleString() }}</span>
                    <button class="item-delete" @click="removeItem(item.id)">
                      <el-icon><Delete /></el-icon>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Footer -->
              <div class="cart-footer">
                <div class="cart-total">
                  <span>合计</span>
                  <span class="total-price">¥{{ totalPrice.toLocaleString() }}</span>
                </div>
                <el-button type="primary" class="checkout-btn" size="large">
                  结算 ({{ items.length }})
                </el-button>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import { ShoppingCart, Delete } from '@element-plus/icons-vue'

defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue'])

const loading = ref(false)
const items = ref([])

const totalPrice = computed(() =>
  items.value.reduce((sum, item) => sum + item.price * item.qty, 0)
)

function removeItem(id) {
  items.value = items.value.filter(item => item.id !== id)
}

function close() {
  emit('update:modelValue', false)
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

.cart-dialog {
  background: var(--color-white);
  border-radius: var(--radius-modal);
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  animation: zoomIn 0.3s ease-out;
  box-shadow: var(--shadow-card-hover);
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.cart-header h3 {
  font-size: 1.125rem;
  font-weight: 600;
}

.dialog-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

/* Loading */
.cart-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  gap: 1rem;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-gold-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

.bounce-dots {
  display: flex;
  gap: 6px;
}

.bounce-dot {
  width: 8px;
  height: 8px;
  background: var(--color-gold-accent);
  border-radius: 50%;
  animation: bounce-dot 1.4s ease-in-out infinite both;
}

.bounce-dot:nth-child(2) { animation-delay: 0.16s; }
.bounce-dot:nth-child(3) { animation-delay: 0.32s; }

/* Empty */
.cart-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  gap: 1rem;
  color: var(--color-text-muted);
}

/* Items */
.cart-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.cart-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1.5rem;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--color-border);
}

.cart-item:last-child {
  border-bottom: none;
}

.item-image {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  flex-shrink: 0;
}

.item-info {
  flex: 1;
}

.item-name {
  font-weight: 500;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.item-qty {
  color: var(--color-text-muted);
  font-size: 0.8rem;
}

.item-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.item-price {
  font-weight: 600;
  color: var(--color-navy);
}

.item-delete {
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 16px;
}

.item-delete:hover {
  color: var(--color-red);
}

/* Footer */
.cart-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--color-border);
}

.cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.total-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-red);
}

.checkout-btn {
  width: 100%;
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.zoom-enter-active {
  animation: zoomIn 0.3s ease-out;
}
.zoom-leave-active {
  animation: zoomIn 0.2s ease-in reverse;
}
</style>
