<template>
  <div class="logistics-view">
    <!-- Hero -->
    <section class="logistics-hero">
      <div class="container hero-inner">
        <h1 class="hero-title serif-title">物流追踪</h1>
        <p class="hero-subtitle">实时查询您的订单物流信息</p>

        <!-- Stats Cards -->
        <div class="stats-cards">
          <div v-for="s in stats" :key="s.label" class="stat-card">
            <div class="stat-blur" />
            <div class="stat-content">
              <span class="stat-value">{{ s.value }}</span>
              <span class="stat-label">{{ s.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Search -->
    <section class="search-section">
      <div class="container">
        <div class="search-box">
          <el-input
            v-model="searchQuery"
            placeholder="输入订单号或运单号查询"
            size="large"
            class="search-input"
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button
            type="primary"
            size="large"
            class="search-btn"
            @click="handleSearch"
          >
            查询
          </el-button>
        </div>
      </div>
    </section>

    <!-- Results -->
    <section v-if="result" class="result-section">
      <div class="container">
        <div class="result-card">
          <div class="result-header">
            <div class="result-info">
              <span class="info-label">订单号</span>
              <span class="info-value">{{ result.orderNo }}</span>
            </div>
            <div class="result-info">
              <span class="info-label">承运商</span>
              <span class="info-value">{{ result.carrier }}</span>
            </div>
            <div class="result-info">
              <span class="info-label">运单号</span>
              <span class="info-value">{{ result.trackingNo }}</span>
            </div>
          </div>

          <!-- Timeline -->
          <div class="timeline">
            <div
              v-for="(step, idx) in result.steps"
              :key="idx"
              class="timeline-item"
              :class="{ active: idx === 0 }"
            >
              <div class="timeline-dot" />
              <div class="timeline-line" />
              <div class="timeline-content">
                <p class="timeline-status">{{ step.status }}</p>
                <p class="timeline-time">{{ step.time }}</p>
                <p class="timeline-desc">{{ step.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Empty State -->
    <section v-else class="empty-section">
      <div class="container empty-content">
        <el-icon :size="80" color="#e2e8f0"><Van /></el-icon>
        <p>输入订单号查询物流信息</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search, Van } from '@element-plus/icons-vue'

const stats = [
  { value: '99.2%', label: '准时送达率' },
  { value: '24h', label: '平均配送时长' },
  { value: '150+', label: '覆盖城市' },
  { value: '100%', label: '全程保险' },
]

const searchQuery = ref('')
const result = ref(null)

function handleSearch() {
  if (!searchQuery.value) return

  result.value = {
    orderNo: searchQuery.value || 'ORD20240001',
    carrier: '顺丰速运',
    trackingNo: 'SF' + Math.floor(Math.random() * 1000000000),
    steps: [
      {
        status: '已签收',
        time: '2024-01-15 14:30',
        description: '您的快件已由本人签收，感谢使用顺丰速运',
      },
      {
        status: '派送中',
        time: '2024-01-15 09:15',
        description: '快件正在派送中，快递员：张先生 138****5678',
      },
      {
        status: '到达目的城市',
        time: '2024-01-14 22:00',
        description: '快件已到达【上海浦东转运中心】',
      },
      {
        status: '运输中',
        time: '2024-01-14 08:30',
        description: '快件已从【深圳集散中心】发出',
      },
      {
        status: '已揽收',
        time: '2024-01-13 16:00',
        description: '顺丰速运已收取快件',
      },
    ],
  }
}
</script>

<style scoped>
/* Hero */
.logistics-hero {
  background: linear-gradient(135deg, var(--color-navy), var(--color-navy-deep));
  padding: 4rem 0 6rem;
  text-align: center;
}

.hero-title {
  font-size: 2.5rem;
  color: #fff;
  margin-bottom: 0.75rem;
}

.hero-subtitle {
  color: var(--color-text-muted);
  margin-bottom: 3rem;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.stat-card {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  overflow: hidden;
}

.stat-blur {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 80px;
  height: 80px;
  background: rgba(251, 191, 36, 0.1);
  border-radius: 50%;
  filter: blur(20px);
}

.stat-content {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-gold-accent);
  font-family: var(--font-serif);
}

.stat-label {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

/* Search */
.search-section {
  margin-top: -2rem;
  position: relative;
  z-index: 2;
  padding-bottom: 2rem;
}

.search-box {
  display: flex;
  gap: 1rem;
  background: var(--color-white);
  padding: 1.5rem;
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card-hover);
}

.search-input {
  flex: 1;
}

.search-btn {
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  padding: 0 2rem;
}

/* Result Card */
.result-section {
  padding-bottom: 3rem;
}

.result-card {
  background: var(--color-white);
  border-radius: var(--radius-card);
  padding: 2rem;
  box-shadow: var(--shadow-card);
}

.result-header {
  display: flex;
  gap: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-label {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.info-value {
  font-weight: 600;
  color: var(--color-navy);
}

/* Timeline */
.timeline {
  padding-left: 1rem;
}

.timeline-item {
  position: relative;
  padding-left: 2rem;
  padding-bottom: 1.5rem;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: 0;
  top: 4px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-border);
  border: 2px solid var(--color-white);
  z-index: 1;
}

.timeline-item.active .timeline-dot {
  background: var(--color-green);
  box-shadow: 0 0 0 4px rgba(5, 150, 105, 0.2);
}

.timeline-line {
  position: absolute;
  left: 5px;
  top: 16px;
  bottom: 0;
  width: 2px;
  background: var(--color-border);
}

.timeline-item:last-child .timeline-line {
  display: none;
}

.timeline-status {
  font-weight: 600;
  color: var(--color-navy);
  margin-bottom: 0.25rem;
}

.timeline-item.active .timeline-status {
  color: var(--color-green);
}

.timeline-time {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin-bottom: 0.25rem;
}

.timeline-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
}

/* Empty */
.empty-section {
  padding: 4rem 0;
}

.empty-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .search-box {
    flex-direction: column;
  }
  .result-header {
    gap: 1rem;
  }
}
</style>
