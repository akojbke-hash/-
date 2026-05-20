<template>
  <section class="hero-carousel" @mouseenter="pauseAuto" @mouseleave="resumeAuto">
    <div class="slides">
      <div
        class="track"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div
          v-for="(slide, idx) in slides"
          :key="idx"
          class="slide"
          :style="{ backgroundImage: `url(${slide.image})` }"
        >
          <div class="slide-overlay" />
          <div class="slide-content">
            <span class="slide-badge serif-title">{{ slide.badge }}</span>
            <h1 class="slide-title serif-title">{{ slide.title }}</h1>
            <p class="slide-desc">{{ slide.description }}</p>
            <button class="slide-cta">{{ slide.cta }}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Navigation Arrows -->
    <button class="arrow arrow-left" @click="prev">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <button class="arrow arrow-right" @click="next">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>

    <!-- Dot Indicators -->
    <div class="dots">
      <button
        v-for="(_, idx) in slides"
        :key="idx"
        class="dot"
        :class="{ active: idx === currentIndex }"
        @click="goTo(idx)"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const slides = [
  {
    badge: 'PREMIUM COLLECTION',
    title: '甄选腕表 · 品质保障',
    description: '全球直采正品腕表，每一枚都经过专业鉴定',
    cta: '立即选购',
    image: '',
  },
  {
    badge: 'NEW ARRIVALS',
    title: '新品上市 · 限量发售',
    description: '最新款式抢先体验，限量供应不容错过',
    cta: '查看新品',
    image: '',
  },
  {
    badge: 'FLASH SALE',
    title: '限时特惠 · 超值抢购',
    description: '精选热门款式，限时折扣等你来',
    cta: '去抢购',
    image: '',
  },
]

const currentIndex = ref(0)
let timer = null

function next() {
  currentIndex.value = (currentIndex.value + 1) % slides.length
}

function prev() {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length
}

function goTo(idx) {
  currentIndex.value = idx
}

function startAuto() {
  timer = setInterval(next, 5000)
}

function pauseAuto() {
  clearInterval(timer)
}

function resumeAuto() {
  startAuto()
}

onMounted(() => startAuto())
onUnmounted(() => clearInterval(timer))
</script>

<style scoped>
.hero-carousel {
  position: relative;
  width: 100%;
  height: 500px;
  background: var(--color-navy);
  overflow: hidden;
}

.slides {
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.track {
  display: flex;
  height: 100%;
  transition: transform 0.5s ease-in-out;
}

.slide {
  flex: 0 0 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
  background-color: var(--color-navy);
}

.slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 23, 42, 0.7),
    rgba(15, 23, 42, 0.9)
  );
}

.slide-content {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 0 2rem;
}

.slide-badge {
  display: inline-block;
  padding: 0.25rem 1rem;
  background: rgba(201, 168, 76, 0.2);
  color: var(--color-gold-accent);
  border: 1px solid var(--color-gold-accent);
  border-radius: var(--radius-full);
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.slide-title {
  font-size: 2.25rem;
  color: #fff;
  line-height: 1.3;
}

.slide-desc {
  color: var(--color-text-muted);
  font-size: 1rem;
  max-width: 500px;
}

.slide-cta {
  display: inline-block;
  padding: 0.75rem 2rem;
  background: var(--color-gold-accent);
  color: #fff;
  border: none;
  border-radius: var(--radius-btn);
  font-size: 1rem;
  cursor: pointer;
  transition: opacity var(--transition-fast);
}

.slide-cta:hover {
  opacity: 0.9;
}

/* Arrows */
.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: #fff;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-fast);
}

.arrow:hover {
  background: rgba(255, 255, 255, 0.25);
}

.arrow-left { left: 1rem; }
.arrow-right { right: 1rem; }

/* Dots */
.dots {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 2;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.dot.active {
  background: var(--color-gold-accent);
}

@media (max-width: 768px) {
  .hero-carousel {
    height: 360px;
  }
  .slide-title {
    font-size: 1.5rem;
  }
  .arrow {
    width: 36px;
    height: 36px;
  }
}
</style>
