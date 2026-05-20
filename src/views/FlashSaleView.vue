<template>
  <div class="flash-sale">
    <!-- Hero -->
    <section class="flash-hero">
      <div class="container">
        <div class="hero-content">
          <span class="live-badge">
            <span class="live-dot" />
            LIVE NOW
          </span>
          <h1 class="hero-title serif-title">
            <span class="lightning">⚡</span>
            限时抢购 · 每日上新
          </h1>
          <p class="hero-subtitle">精选全球奢侈品，限时折扣不容错过</p>
        </div>
      </div>
    </section>

    <!-- Category Tabs -->
    <section class="category-section">
      <div class="container">
        <div class="category-tabs">
          <button
            v-for="cat in categories"
            :key="cat.key"
            class="cat-tab"
            :class="{ active: activeCategory === cat.key }"
            @click="selectCategory(cat.key)"
          >
            <span class="cat-icon" v-html="cat.icon" />
            <span class="cat-info">
              <span class="cat-title">{{ cat.title }}</span>
              <span class="cat-sub">{{ cat.sub }}</span>
            </span>
          </button>
        </div>

        <!-- Brand Filter -->
        <div class="brand-filter">
          <button
            v-for="brand in brands"
            :key="brand"
            class="brand-btn"
            :class="{ active: activeBrand === brand }"
            @click="activeBrand = brand"
          >
            {{ brand }}
          </button>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="products-section">
      <div class="container">
        <!-- Skeleton Loading -->
        <div v-if="loading" class="products-grid">
          <div v-for="n in 8" :key="n" class="skeleton-card">
            <div class="skeleton skeleton-img" />
            <div class="skeleton-body">
              <div class="skeleton skeleton-text w60" />
              <div class="skeleton skeleton-text w80" />
              <div class="skeleton skeleton-text w40" />
              <div class="skeleton skeleton-bar" />
              <div class="skeleton skeleton-btn" />
            </div>
          </div>
        </div>

        <!-- Actual Products -->
        <div v-else class="products-grid">
          <div
            v-for="product in products"
            :key="product.id"
            class="product-card"
            @click="openProduct(product)"
          >
            <div class="card-image">
              <div class="image-placeholder">
                <el-icon :size="48" color="#cbd5e1"><Picture /></el-icon>
              </div>
              <span v-if="product.discount" class="discount-badge">
                -{{ product.discount }}%
              </span>
            </div>
            <div class="card-body">
              <p class="brand-name">{{ product.brand }}</p>
              <p class="product-name">{{ product.name }}</p>
              <div class="price-row">
                <span class="current-price">
                  ¥{{ product.price.toLocaleString() }}
                </span>
                <span v-if="product.originalPrice" class="original-price">
                  ¥{{ product.originalPrice.toLocaleString() }}
                </span>
              </div>
              <div class="stock-bar">
                <div
                  class="stock-fill"
                  :style="{ width: product.stockPercent + '%' }"
                />
              </div>
              <el-button class="buy-btn" size="default">
                立即购买
              </el-button>
            </div>
          </div>
        </div>

        <!-- Infinite Scroll Sentinel -->
        <div ref="sentinel" class="scroll-sentinel">
          <div v-if="loadingMore" class="loading-more">
            <div class="spinner" />
          </div>
        </div>
      </div>
    </section>

    <!-- Product Popup -->
    <ProductPopup
      v-model="showPopup"
      :product="selectedProduct"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Picture } from '@element-plus/icons-vue'
import ProductPopup from '../components/ProductPopup.vue'

const categories = [
  { key: 'watches', title: '常规腕表', sub: '经典款式', icon: '⌚' },
  { key: 'special', title: '特别款', sub: '限量版', icon: '💎' },
  { key: 'vip', title: 'VIP专区', sub: '尊享折扣', icon: '👑' },
  { key: 'bags', title: '箱包', sub: '名牌包袋', icon: '👜' },
  { key: 'jewelry', title: '珠宝', sub: '精美珠宝', icon: '💍' },
]

const brands = ['全部', 'Rolex', 'Omega', 'Patek Philippe', 'Cartier', 'AP', 'IWC']

const activeCategory = ref('watches')
const activeBrand = ref('全部')
const loading = ref(true)
const loadingMore = ref(false)
const showPopup = ref(false)
const selectedProduct = ref({})
const sentinel = ref(null)

const products = ref([])

function generateProducts(count, startId = 1) {
  const mockBrands = ['Rolex', 'Omega', 'Patek Philippe', 'Cartier', 'AP']
  const mockNames = [
    'Submariner Date', 'Seamaster 300', 'Nautilus 5711',
    'Santos de Cartier', 'Royal Oak', 'Daytona',
    'Speedmaster', 'Calatrava', 'Tank Française',
  ]
  return Array.from({ length: count }, (_, i) => {
    const id = startId + i
    const brand = mockBrands[Math.floor(Math.random() * mockBrands.length)]
    const name = mockNames[Math.floor(Math.random() * mockNames.length)]
    const price = Math.floor(Math.random() * 500000) + 50000
    const discount = Math.floor(Math.random() * 30) + 5
    const originalPrice = Math.floor(price / (1 - discount / 100))
    return {
      id: `W${String(id).padStart(5, '0')}`,
      brand,
      name,
      price,
      originalPrice,
      discount,
      stockPercent: Math.floor(Math.random() * 80) + 10,
      images: [],
      rush: Math.random() > 0.7,
      rushTime: '02:30:00',
    }
  })
}

function selectCategory(key) {
  activeCategory.value = key
  loading.value = true
  products.value = []
  setTimeout(() => {
    products.value = generateProducts(8)
    loading.value = false
  }, 800)
}

function openProduct(product) {
  selectedProduct.value = product
  showPopup.value = true
}

let observer = null

onMounted(() => {
  setTimeout(() => {
    products.value = generateProducts(8)
    loading.value = false
  }, 800)

  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !loading.value && !loadingMore.value) {
        loadingMore.value = true
        setTimeout(() => {
          const newProducts = generateProducts(4, products.value.length + 1)
          products.value.push(...newProducts)
          loadingMore.value = false
        }, 600)
      }
    },
    { threshold: 0.1 }
  )

  if (sentinel.value) {
    observer.observe(sentinel.value)
  }
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<style scoped>
.flash-sale {
  background: var(--color-bg);
}

/* Hero */
.flash-hero {
  background: linear-gradient(135deg, var(--color-navy), var(--color-navy-deep));
  padding: 4rem 0;
}

.hero-content {
  text-align: center;
}

.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(220, 38, 38, 0.2);
  color: var(--color-red);
  padding: 0.35rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.live-dot {
  width: 8px;
  height: 8px;
  background: var(--color-red);
  border-radius: 50%;
  animation: flash-blink 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.lightning {
  font-size: 2rem;
}

.hero-title {
  font-size: 2.25rem;
  color: #fff;
  margin-bottom: 0.75rem;
}

.hero-subtitle {
  color: var(--color-text-muted);
  font-size: 1rem;
}

/* Categories */
.category-section {
  padding: 2rem 0 1rem;
}

.category-tabs {
  display: flex;
  gap: 0.75rem;
  overflow-x: auto;
  padding-bottom: 1rem;
}

.cat-tab {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-card);
  background: var(--color-white);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.cat-tab.active {
  border-color: var(--color-gold-accent);
  color: var(--color-gold-accent);
  background: #fff;
}

.cat-tab:not(.active) {
  color: var(--color-text-secondary);
}

.cat-icon {
  font-size: 1.5rem;
}

.cat-info {
  display: flex;
  flex-direction: column;
  text-align: left;
}

.cat-title {
  font-weight: 600;
  font-size: 0.9rem;
}

.cat-sub {
  font-size: 0.75rem;
  opacity: 0.7;
}

/* Brand Filter */
.brand-filter {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.brand-btn {
  padding: 0.35rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-white);
  font-size: 0.8rem;
  cursor: pointer;
  transition: all var(--transition-fast);
  color: var(--color-text-secondary);
}

.brand-btn.active {
  background: var(--color-navy);
  color: #fff;
  border-color: var(--color-navy);
}

/* Products Grid */
.products-section {
  padding-bottom: 3rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

/* Skeleton */
.skeleton-card {
  border-radius: var(--radius-card);
  overflow: hidden;
  background: var(--color-white);
}

.skeleton-img {
  width: 100%;
  aspect-ratio: 1;
}

.skeleton-body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skeleton-text {
  height: 14px;
}

.skeleton-text.w60 { width: 60%; }
.skeleton-text.w80 { width: 80%; }
.skeleton-text.w40 { width: 40%; }

.skeleton-bar {
  height: 8px;
  width: 100%;
  margin-top: 0.5rem;
}

.skeleton-btn {
  height: 36px;
  width: 100%;
  margin-top: 0.25rem;
}

/* Product Card */
.product-card {
  background: var(--color-white);
  border-radius: var(--radius-card);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-base);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.product-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: scale(1.02);
}

.card-image {
  position: relative;
  aspect-ratio: 1;
  background: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
}

.discount-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  background: var(--color-red);
  color: #fff;
  padding: 0.2rem 0.6rem;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}

.card-body {
  padding: 1rem;
}

.brand-name {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.25rem;
}

.product-name {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--color-navy);
  margin-bottom: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.current-price {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-navy);
}

.original-price {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  text-decoration: line-through;
}

.stock-bar {
  height: 6px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 0.75rem;
}

.stock-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-gold-accent), #f59e0b);
  border-radius: var(--radius-full);
  transition: width 0.5s ease;
}

.buy-btn {
  width: 100%;
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  color: #fff !important;
}

/* Loading More */
.scroll-sentinel {
  padding: 2rem 0;
  display: flex;
  justify-content: center;
}

.loading-more {
  display: flex;
  justify-content: center;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-gold-accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
  .hero-title {
    font-size: 1.5rem;
  }
  .category-tabs {
    gap: 0.5rem;
  }
}
</style>
