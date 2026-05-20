<template>
  <teleport to="body">
    <transition name="fade">
      <div v-if="modelValue" class="dialog-mask glass-overlay" @click.self="close">
        <transition name="zoom">
          <div v-if="modelValue" class="dialog-box">
            <button class="dialog-close" @click="close">&times;</button>

            <!-- Tabs -->
            <div class="dialog-tabs">
              <button
                class="tab-btn"
                :class="{ active: tab === 'login' }"
                @click="tab = 'login'"
              >
                登录
              </button>
              <button
                class="tab-btn"
                :class="{ active: tab === 'register' }"
                @click="tab = 'register'"
              >
                注册
              </button>
            </div>

            <!-- Login Form -->
            <form v-if="tab === 'login'" class="dialog-form" @submit.prevent="handleLogin">
              <el-input
                v-model="loginForm.username"
                placeholder="请输入账号"
                size="large"
                :prefix-icon="User"
              />
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
                size="large"
                :prefix-icon="Lock"
                show-password
              />
              <el-button
                type="primary"
                class="submit-btn"
                native-type="submit"
                size="large"
                :disabled="!loginValid"
              >
                登录
              </el-button>
            </form>

            <!-- Register Form -->
            <form v-else class="dialog-form" @submit.prevent="handleRegister">
              <el-input
                v-model="regForm.username"
                placeholder="请输入账号"
                size="large"
                :prefix-icon="User"
              />
              <el-input
                v-model="regForm.password"
                type="password"
                placeholder="请输入密码 (6-20位)"
                size="large"
                :prefix-icon="Lock"
                show-password
              />
              <el-input
                v-model="regForm.confirmPassword"
                type="password"
                placeholder="请确认密码"
                size="large"
                :prefix-icon="Lock"
                show-password
              />
              <el-input
                v-model="regForm.inviteCode"
                placeholder="邀请码 (选填)"
                size="large"
                :prefix-icon="Ticket"
              />
              <el-button
                type="primary"
                class="submit-btn"
                native-type="submit"
                size="large"
                :disabled="!regValid"
              >
                注册
              </el-button>
            </form>
          </div>
        </transition>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
import { ref, computed } from 'vue'
import { User, Lock, Ticket } from '@element-plus/icons-vue'

const props = defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue'])

const tab = ref('login')

const loginForm = ref({ username: '', password: '' })
const regForm = ref({
  username: '',
  password: '',
  confirmPassword: '',
  inviteCode: '',
})

const loginValid = computed(() =>
  loginForm.value.username && loginForm.value.password
)

const regValid = computed(() => {
  const f = regForm.value
  return (
    f.username &&
    f.password.length >= 6 &&
    f.password.length <= 20 &&
    f.password === f.confirmPassword
  )
})

function close() {
  emit('update:modelValue', false)
}

function handleLogin() {
  if (!loginValid.value) return
  close()
}

function handleRegister() {
  if (!regValid.value) return
  close()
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

.dialog-box {
  background: var(--color-white);
  border-radius: var(--radius-modal);
  width: 90%;
  max-width: 420px;
  padding: 2rem;
  position: relative;
  animation: zoomIn 0.3s ease-out;
  box-shadow: var(--shadow-card-hover);
}

.dialog-close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-text-secondary);
  cursor: pointer;
  line-height: 1;
}

.dialog-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 1.5rem;
  border-bottom: 2px solid var(--color-border);
}

.tab-btn {
  flex: 1;
  padding: 0.75rem;
  border: none;
  background: none;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text-secondary);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all var(--transition-fast);
}

.tab-btn.active {
  color: var(--color-gold-accent);
  border-bottom-color: var(--color-gold-accent);
}

.dialog-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.submit-btn {
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  width: 100%;
  margin-top: 0.5rem;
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
