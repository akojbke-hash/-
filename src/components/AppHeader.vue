<template>
  <header class="app-header">
    <div class="header-inner container">
      <router-link to="/" class="logo serif-title">ROLEX8865</router-link>

      <!-- Desktop Nav -->
      <nav class="desktop-nav hide-mobile">
        <router-link to="/" class="nav-link">首页</router-link>
        <router-link to="/flash-sale" class="nav-link">闪购</router-link>
        <router-link to="/recycling" class="nav-link">回收</router-link>
        <router-link to="/logistics" class="nav-link">物流</router-link>
        <router-link to="/market" class="nav-link">行情</router-link>
        <router-link to="/account" class="nav-link">账户</router-link>
      </nav>

      <div class="header-actions">
        <!-- Language Selector -->
        <el-dropdown trigger="click" class="lang-dropdown hide-mobile">
          <span class="lang-trigger">
            <el-icon><GlobeFilled /></el-icon>
            <span class="lang-text">中文</span>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div class="lang-search">
                <el-input
                  v-model="langSearch"
                  placeholder="搜索语言"
                  size="small"
                  :prefix-icon="Search"
                />
              </div>
              <el-dropdown-item
                v-for="lang in filteredLangs"
                :key="lang.code"
              >
                {{ lang.name }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- Cart -->
        <el-badge :value="cartCount" :hidden="cartCount === 0" class="cart-badge">
          <el-button
            :icon="ShoppingCart"
            circle
            class="header-icon-btn"
            @click="$emit('open-cart')"
          />
        </el-badge>

        <!-- Auth Buttons -->
        <div class="auth-buttons hide-mobile">
          <el-button text class="login-btn" @click="$emit('open-login')">
            登录
          </el-button>
          <el-button class="register-btn" @click="$emit('open-login')">
            注册
          </el-button>
        </div>

        <!-- Mobile Hamburger -->
        <el-button
          :icon="Menu"
          circle
          class="hamburger-btn hide-desktop"
          @click="drawerOpen = true"
        />
      </div>
    </div>

    <!-- Mobile Drawer -->
    <el-drawer
      v-model="drawerOpen"
      direction="rtl"
      :size="280"
      :show-close="false"
      class="mobile-drawer"
    >
      <template #header>
        <span class="drawer-logo serif-title">ROLEX8865</span>
      </template>
      <nav class="drawer-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="drawer-link"
          @click="drawerOpen = false"
        >
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>
      <el-divider />
      <div class="drawer-auth">
        <el-button
          class="register-btn drawer-register"
          @click="drawerOpen = false; $emit('open-login')"
        >
          登录 / 注册
        </el-button>
      </div>
    </el-drawer>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  ShoppingCart, Menu, Search, House,
  Lightning, Refresh, Van, TrendCharts, User,
} from '@element-plus/icons-vue'

/* eslint-disable-next-line no-unused-vars */
const GlobeFilled = {
  name: 'GlobeFilled',
  render() {
    return null
  },
}

defineEmits(['open-login', 'open-cart'])

const drawerOpen = ref(false)
const langSearch = ref('')
const cartCount = ref(0)

const languages = [
  { code: 'zh', name: '中文', region: '亚洲' },
  { code: 'en', name: 'English', region: 'Americas' },
  { code: 'ja', name: '日本語', region: '亚洲' },
  { code: 'ko', name: '한국어', region: '亚洲' },
  { code: 'fr', name: 'Français', region: 'Europe' },
  { code: 'de', name: 'Deutsch', region: 'Europe' },
]

const filteredLangs = computed(() => {
  if (!langSearch.value) return languages
  const q = langSearch.value.toLowerCase()
  return languages.filter(l =>
    l.name.toLowerCase().includes(q) || l.code.includes(q)
  )
})

const navItems = [
  { path: '/', label: '首页', icon: House },
  { path: '/flash-sale', label: '闪购', icon: Lightning },
  { path: '/recycling', label: '回收', icon: Refresh },
  { path: '/logistics', label: '物流', icon: Van },
  { path: '/market', label: '行情', icon: TrendCharts },
  { path: '/account', label: '账户', icon: User },
]
</script>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: var(--color-navy);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  height: 64px;
}

.header-inner {
  display: flex;
  align-items: center;
  height: 100%;
  gap: 2rem;
}

.logo {
  font-size: 24px;
  color: var(--color-gold-accent);
  letter-spacing: 2px;
  font-weight: 700;
  white-space: nowrap;
}

.desktop-nav {
  display: flex;
  gap: 0.25rem;
  flex: 1;
}

.nav-link {
  color: var(--color-text-muted);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-btn);
  transition: all var(--transition-fast);
  font-size: 14px;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-gold-accent);
  background: rgba(201, 168, 76, 0.1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-left: auto;
}

.lang-trigger {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 14px;
}

.lang-trigger:hover {
  color: var(--color-gold-accent);
}

.lang-search {
  padding: 8px;
}

.header-icon-btn {
  background: transparent !important;
  border: none !important;
  color: var(--color-text-muted) !important;
  font-size: 18px;
}

.header-icon-btn:hover {
  color: var(--color-gold-accent) !important;
}

.login-btn {
  color: var(--color-text-muted) !important;
}

.login-btn:hover {
  color: var(--color-gold-accent) !important;
}

.register-btn {
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  color: #fff !important;
  border-radius: var(--radius-btn);
}

.register-btn:hover {
  opacity: 0.9;
}

.hamburger-btn {
  background: transparent !important;
  border: none !important;
  color: var(--color-text-muted) !important;
}

/* Drawer Styles */
.drawer-logo {
  font-size: 20px;
  color: var(--color-gold-accent);
  letter-spacing: 2px;
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.drawer-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--color-text-muted);
  border-radius: var(--radius-btn);
  transition: all var(--transition-fast);
}

.drawer-link:hover,
.drawer-link.router-link-active {
  color: var(--color-gold-accent);
  background: rgba(201, 168, 76, 0.1);
}

.drawer-auth {
  padding: 1rem;
}

.drawer-register {
  width: 100%;
}

:deep(.mobile-drawer .el-drawer) {
  background: var(--color-navy) !important;
}

:deep(.mobile-drawer .el-drawer__header) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 0;
  padding: 1rem 1.5rem;
}

:deep(.mobile-drawer .el-divider) {
  border-color: rgba(255, 255, 255, 0.1);
}

@media (max-width: 768px) {
  .desktop-nav,
  .auth-buttons,
  .lang-dropdown {
    display: none;
  }
  .lang-text {
    display: none;
  }
}
</style>
