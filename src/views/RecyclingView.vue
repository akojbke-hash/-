<template>
  <div class="recycling-view">
    <!-- Hero -->
    <section class="recycle-hero">
      <div class="hero-bg" />
      <div class="hero-overlay" />
      <div class="container hero-inner">
        <h1 class="hero-title serif-title">
          名表回收 · <span class="gold-text">高价收购</span>
        </h1>
        <p class="hero-subtitle">
          专业团队，公正评估，让您的闲置腕表焕发新价值
        </p>
      </div>
    </section>

    <!-- Form Card -->
    <section class="form-section">
      <div class="container">
        <div class="form-card">
          <div class="form-indicator" />
          <h2 class="form-title">提交回收信息</h2>
          <p class="form-desc">填写以下信息，我们将在24小时内为您提供评估报价</p>

          <form class="recycle-form" @submit.prevent="handleSubmit">
            <div class="form-grid">
              <el-select
                v-model="form.brand"
                placeholder="选择品牌"
                size="large"
                class="form-item"
              >
                <el-option
                  v-for="b in brandOptions"
                  :key="b"
                  :label="b"
                  :value="b"
                />
              </el-select>

              <el-input
                v-model="form.model"
                placeholder="型号 (如: Submariner 116610LN)"
                size="large"
                class="form-item"
              />

              <el-select
                v-model="form.year"
                placeholder="购买年份"
                size="large"
                class="form-item"
              >
                <el-option
                  v-for="y in years"
                  :key="y"
                  :label="String(y)"
                  :value="y"
                />
              </el-select>

              <el-select
                v-model="form.condition"
                placeholder="成色"
                size="large"
                class="form-item"
              >
                <el-option label="全新 (未使用)" value="new" />
                <el-option label="99新 (几乎全新)" value="like-new" />
                <el-option label="95新 (轻微使用痕迹)" value="excellent" />
                <el-option label="9成新 (正常使用痕迹)" value="good" />
                <el-option label="8成新及以下" value="fair" />
              </el-select>
            </div>

            <el-input
              v-model="form.description"
              type="textarea"
              placeholder="详细描述 (附件、配件、购买渠道等)"
              :rows="3"
              size="large"
              class="form-item-full"
            />

            <div class="upload-area">
              <el-upload
                action="#"
                :auto-upload="false"
                list-type="picture-card"
                :limit="6"
              >
                <el-icon :size="24"><Plus /></el-icon>
                <template #tip>
                  <div class="upload-tip">最多上传6张图片</div>
                </template>
              </el-upload>
            </div>

            <div class="form-grid">
              <el-input
                v-model="form.contact"
                placeholder="联系人姓名"
                size="large"
                class="form-item"
              />
              <el-input
                v-model="form.phone"
                placeholder="联系电话"
                size="large"
                class="form-item"
              />
              <el-input
                v-model="form.email"
                placeholder="电子邮箱"
                size="large"
                class="form-item"
              />
              <el-input
                v-model="form.city"
                placeholder="所在城市"
                size="large"
                class="form-item"
              />
            </div>

            <el-button
              type="primary"
              native-type="submit"
              size="large"
              class="submit-btn"
            >
              提交评估申请
            </el-button>
          </form>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="why-section section-padding">
      <div class="container">
        <h2 class="section-title serif-title">为什么选择我们</h2>
        <div class="features-grid">
          <div v-for="f in features" :key="f.title" class="feature-card">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="faq-section section-padding">
      <div class="container">
        <h2 class="section-title serif-title">常见问题</h2>
        <div class="faq-list">
          <div
            v-for="(faq, idx) in faqs"
            :key="idx"
            class="faq-item"
            :class="{ open: openFaq === idx }"
          >
            <button class="faq-question" @click="toggleFaq(idx)">
              <span>{{ faq.q }}</span>
              <el-icon>
                <ArrowDown v-if="openFaq !== idx" />
                <ArrowUp v-else />
              </el-icon>
            </button>
            <transition name="collapse">
              <div v-if="openFaq === idx" class="faq-answer">
                <p>{{ faq.a }}</p>
              </div>
            </transition>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Plus, ArrowDown, ArrowUp } from '@element-plus/icons-vue'

const brandOptions = [
  'Rolex', 'Omega', 'Patek Philippe', 'Audemars Piguet',
  'Cartier', 'IWC', 'Panerai', 'Breitling', 'TAG Heuer', '其他',
]

const currentYear = new Date().getFullYear()
const years = Array.from({ length: 30 }, (_, i) => currentYear - i)

const form = ref({
  brand: '',
  model: '',
  year: '',
  condition: '',
  description: '',
  contact: '',
  phone: '',
  email: '',
  city: '',
})

const features = [
  { icon: '🔍', title: '专业鉴定', desc: '资深鉴定师团队，确保每一枚腕表真伪无误' },
  { icon: '⚡', title: '快速报价', desc: '提交信息后24小时内获得专业评估报价' },
  { icon: '💰', title: '价格公道', desc: '参考国际市场行情，给出最具竞争力的回收价格' },
  { icon: '🔒', title: '安全保障', desc: '全程保险护航，资金即时到账，交易安全无忧' },
]

const faqs = [
  { q: '回收流程是怎样的？', a: '提交信息 → 初步报价 → 邮寄/到店鉴定 → 确认价格 → 即时打款' },
  { q: '回收周期需要多久？', a: '从您提交信息到收到款项，通常3-5个工作日即可完成' },
  { q: '哪些品牌可以回收？', a: '我们回收所有主流奢侈腕表品牌，包括Rolex、Omega、Patek Philippe等' },
  { q: '如何保证交易安全？', a: '全程保险覆盖，第三方监管，资金通过银行直接转账' },
  { q: '没有原盒和证书可以回收吗？', a: '可以的，但有完整附件的腕表会获得更高的评估价格' },
  { q: '回收价格如何确定？', a: '根据品牌、型号、成色、市场行情等综合因素，由专业鉴定师评估定价' },
]

const openFaq = ref(null)

function toggleFaq(idx) {
  openFaq.value = openFaq.value === idx ? null : idx
}

function handleSubmit() {
  // Form submission logic
}
</script>

<style scoped>
/* Hero */
.recycle-hero {
  position: relative;
  background: var(--color-navy);
  padding-top: 6rem;
  padding-bottom: 12rem;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  opacity: 0.3;
  filter: blur(4px);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    #0f172acc,
    #0f172ae6,
    #f8fafc
  );
}

.hero-inner {
  position: relative;
  z-index: 1;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  color: #fff;
  margin-bottom: 1rem;
}

.hero-subtitle {
  color: var(--color-text-muted);
  font-size: 1.125rem;
}

/* Form Card */
.form-section {
  margin-top: -8rem;
  position: relative;
  z-index: 2;
  padding-bottom: 3rem;
}

.form-card {
  background: var(--color-white);
  border-radius: var(--radius-card);
  padding: 2.5rem;
  box-shadow: var(--shadow-card-hover);
  position: relative;
}

.form-indicator {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: var(--color-gold);
  border-radius: var(--radius-full);
}

.form-title {
  text-align: center;
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  margin-top: 0.5rem;
}

.form-desc {
  text-align: center;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-item-full {
  margin-bottom: 1rem;
}

.upload-area {
  margin-bottom: 1.5rem;
}

.upload-tip {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
}

.submit-btn {
  width: 100%;
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  margin-top: 1rem;
}

/* Features */
.section-title {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 2.5rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.feature-card {
  text-align: center;
  padding: 2rem 1.5rem;
  background: var(--color-white);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  transition: all var(--transition-base);
}

.feature-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
}

.feature-card p {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

/* FAQ */
.faq-section {
  background: var(--color-white);
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid var(--color-border);
}

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  background: none;
  border: none;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-navy);
  cursor: pointer;
  text-align: left;
}

.faq-answer {
  padding: 0 0 1.25rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
}

.collapse-enter-active,
.collapse-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.collapse-enter-from,
.collapse-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0;
  padding-bottom: 0;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  .form-grid {
    grid-template-columns: 1fr;
  }
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
