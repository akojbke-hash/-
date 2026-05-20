<template>
  <section class="service-center section-padding">
    <div class="container">
      <div class="service-grid">
        <!-- Recovery Card -->
        <div class="service-card service-card-recovery">
          <div class="card-overlay" />
          <div class="card-content card-content-bottom">
            <h3 class="card-title">名表回收</h3>
            <p class="card-desc">专业评估，高价回收您的闲置腕表</p>
            <router-link to="/recycling" class="card-link">
              了解更多 →
            </router-link>
          </div>
        </div>

        <!-- Trade-In Card -->
        <div class="service-card service-card-trade">
          <div class="card-content card-content-center">
            <div class="trade-icon">
              <el-icon :size="48"><RefreshRight /></el-icon>
            </div>
            <h3 class="card-title dark">以旧换新</h3>
            <p class="card-desc dark">旧表抵新表，升级您的腕间品位</p>
            <router-link to="/recycling" class="card-link gold">
              立即置换 →
            </router-link>
          </div>
        </div>

        <!-- Vault Card -->
        <div class="service-card service-card-vault">
          <div class="card-overlay vault-overlay" />
          <div class="card-content card-content-bottom">
            <h3 class="card-title">保险托管</h3>
            <p class="card-desc">安全存储，专业保养，让您的腕表保值增值</p>
            <span class="card-link">了解更多 →</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { RefreshRight } from '@element-plus/icons-vue'
</script>

<style scoped>
.service-center {
  background: var(--color-white);
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.service-card {
  position: relative;
  border-radius: var(--radius-card);
  overflow: hidden;
  min-height: 320px;
  cursor: pointer;
  transition: box-shadow var(--transition-base), transform var(--transition-base);
}

.service-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

.card-overlay {
  position: absolute;
  inset: 0;
  transition: background var(--transition-base);
}

/* Recovery Card */
.service-card-recovery {
  background: linear-gradient(135deg, #1e293b, #0f172a);
}

.service-card-recovery .card-overlay {
  background: linear-gradient(transparent, #0f172ae6);
}

/* Trade Card */
.service-card-trade {
  background: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.trade-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(201, 168, 76, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-gold-accent);
  margin-bottom: 1rem;
}

/* Vault Card */
.service-card-vault {
  background: linear-gradient(135deg, #1e293b, #334155);
}

.vault-overlay {
  background: #0f172a99;
}

.service-card-vault:hover .vault-overlay {
  background: #0f172a80;
}

/* Content Layout */
.card-content {
  position: relative;
  z-index: 1;
  padding: 1.5rem;
}

.card-content-bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
}

.card-content-center {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
}

.card-title.dark {
  color: var(--color-navy);
}

.card-desc {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0.75rem;
}

.card-desc.dark {
  color: var(--color-text-secondary);
}

.card-link {
  font-size: 0.875rem;
  color: var(--color-gold-accent);
  transition: opacity var(--transition-fast);
}

.card-link.gold {
  color: var(--color-gold-accent);
}

.card-link:hover {
  opacity: 0.8;
}

@media (max-width: 768px) {
  .service-grid {
    grid-template-columns: 1fr;
  }
}
</style>
