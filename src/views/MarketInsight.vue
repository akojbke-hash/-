<template>
  <div class="market-insight">
    <!-- Hero -->
    <section class="market-hero">
      <div class="container hero-inner">
        <h1 class="hero-title serif-title">行情资讯</h1>
        <p class="hero-subtitle">掌握市场动态，洞察腕表投资趋势</p>

        <!-- Market Index -->
        <div class="index-card">
          <div class="index-blur" />
          <div class="index-content">
            <span class="index-label">综合行情指数</span>
            <div class="index-value serif-title">{{ marketIndex }}</div>
            <div class="index-change" :class="changeClass">
              <span>{{ changeSign }}{{ marketChange }}%</span>
              <span class="change-label">较上月</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Tabs -->
    <section class="tabs-section">
      <div class="container">
        <div class="category-tabs">
          <button
            v-for="cat in categories"
            :key="cat"
            class="tab-btn"
            :class="{ active: activeTab === cat }"
            @click="activeTab = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- Articles Grid -->
    <section class="articles-section section-padding">
      <div class="container">
        <div class="articles-grid">
          <article
            v-for="article in articles"
            :key="article.id"
            class="article-card"
            @click="openArticle(article)"
          >
            <div class="article-image">
              <div class="image-placeholder">
                <el-icon :size="36" color="#cbd5e1"><Document /></el-icon>
              </div>
            </div>
            <div class="article-body">
              <span class="article-category">{{ article.category }}</span>
              <h3 class="article-title">{{ article.title }}</h3>
              <p class="article-excerpt">{{ article.excerpt }}</p>
              <span class="article-date">{{ article.date }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Article Detail Modal -->
    <teleport to="body">
      <transition name="fade">
        <div
          v-if="showArticle"
          class="article-modal glass-overlay"
          @click.self="showArticle = false"
        >
          <div class="article-detail">
            <button class="detail-close" @click="showArticle = false">
              &times;
            </button>
            <div class="detail-header">
              <span class="detail-category">{{ selectedArticle.category }}</span>
              <h1 class="detail-title serif-title">{{ selectedArticle.title }}</h1>
              <span class="detail-date">{{ selectedArticle.date }}</span>
            </div>
            <div class="detail-content" v-html="selectedArticle.content" />
          </div>
        </div>
      </transition>
    </teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Document } from '@element-plus/icons-vue'

const marketIndex = ref(1285.6)
const marketChange = ref(3.2)

const changeClass = computed(() =>
  marketChange.value >= 0 ? 'positive' : 'negative'
)
const changeSign = computed(() =>
  marketChange.value >= 0 ? '+' : ''
)

const categories = [
  '全部', '行业资讯', '选购指南', '市场趋势',
  '品牌故事', '保养知识', '收藏家专栏',
]

const activeTab = ref('全部')
const showArticle = ref(false)
const selectedArticle = ref({})

const articles = ref([
  {
    id: 1,
    category: '市场趋势',
    title: '2024年奢侈腕表市场展望：哪些品牌值得关注',
    excerpt: '随着全球经济复苏，奢侈品市场呈现出新的增长趋势...',
    date: '2024-01-15',
    content: '<p>随着全球经济逐步复苏，奢侈腕表市场在2024年展现出强劲的增长势头。本文将深入分析当前市场格局，为收藏家和投资者提供参考。</p><h3>市场概况</h3><p>根据最新数据，全球奢侈腕表市场规模已突破500亿美元，预计未来五年将保持8-10%的年均增长率。</p>',
  },
  {
    id: 2,
    category: '选购指南',
    title: '入门级奢侈腕表选购指南：5万元预算推荐',
    excerpt: '对于初次接触奢侈腕表的消费者，如何在预算内选到合适的款式...',
    date: '2024-01-12',
    content: '<p>选择人生中第一枚奢侈腕表是一件令人兴奋的事情。本指南将帮助您在5万元预算内找到最适合的款式。</p>',
  },
  {
    id: 3,
    category: '品牌故事',
    title: 'Rolex Submariner 的传奇历史',
    excerpt: '从1953年诞生至今，Submariner一直是潜水腕表的标杆...',
    date: '2024-01-10',
    content: '<p>Rolex Submariner 自1953年问世以来，一直是专业潜水腕表的代名词。让我们回顾这枚传奇时计的发展历程。</p>',
  },
  {
    id: 4,
    category: '保养知识',
    title: '机械腕表日常保养的10个要点',
    excerpt: '正确的保养习惯可以延长腕表的使用寿命，保持其精准度...',
    date: '2024-01-08',
    content: '<p>机械腕表是精密的工艺品，正确的日常保养不仅能延长使用寿命，还能保持腕表的精准性和美观度。</p>',
  },
  {
    id: 5,
    category: '行业资讯',
    title: '各大拍卖行2024春季腕表拍卖预览',
    excerpt: '苏富比、佳士得等拍卖行陆续公布春季拍卖目录...',
    date: '2024-01-05',
    content: '<p>2024年春季，各大国际拍卖行纷纷推出重量级腕表拍品。本文为您预览最值得关注的拍卖亮点。</p>',
  },
  {
    id: 6,
    category: '收藏家专栏',
    title: '从入门到资深：腕表收藏的进阶之路',
    excerpt: '一位资深收藏家分享他20年的腕表收藏心得和经验...',
    date: '2024-01-03',
    content: '<p>收藏腕表不仅是一种爱好，更是一门学问。本文将从一位资深收藏家的视角，分享收藏之路上的经验与感悟。</p>',
  },
])

function openArticle(article) {
  selectedArticle.value = article
  showArticle.value = true
}
</script>

<style scoped>
/* Hero */
.market-hero {
  background: linear-gradient(135deg, var(--color-navy), var(--color-navy-deep));
  padding: 4rem 0 5rem;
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

/* Index Card */
.index-card {
  position: relative;
  display: inline-block;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-card);
  padding: 2rem 4rem;
  overflow: hidden;
}

.index-blur {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at center,
    rgba(251, 191, 36, 0.05),
    transparent
  );
}

.index-content {
  position: relative;
}

.index-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  display: block;
  margin-bottom: 0.5rem;
}

.index-value {
  font-size: 3.5rem;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  margin-bottom: 0.5rem;
}

.index-change {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
}

.index-change.positive {
  color: var(--color-green);
}

.index-change.negative {
  color: var(--color-red);
}

.change-label {
  font-weight: 400;
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

/* Tabs */
.tabs-section {
  padding: 2rem 0 0;
}

.category-tabs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
}

.tab-btn {
  padding: 0.5rem 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  background: var(--color-white);
  cursor: pointer;
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.tab-btn.active {
  background: var(--color-navy);
  color: #fff;
  border-color: var(--color-navy);
}

/* Articles */
.articles-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.article-card {
  display: flex;
  background: var(--color-white);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition: all var(--transition-base);
}

.article-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.article-image {
  width: 200px;
  flex-shrink: 0;
  background: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.article-body {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.article-category {
  font-size: 0.75rem;
  color: var(--color-link-alt);
  font-weight: 600;
  text-transform: uppercase;
}

.article-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-navy);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-excerpt {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-date {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin-top: auto;
}

/* Article Detail Modal */
.article-modal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.2s ease-out;
}

.article-detail {
  background: var(--color-white);
  border-radius: var(--radius-modal);
  width: 90%;
  max-width: 800px;
  max-height: 85vh;
  overflow-y: auto;
  padding: 3rem;
  position: relative;
  animation: zoomIn 0.3s ease-out;
}

.detail-close {
  position: absolute;
  top: 1rem;
  right: 1.5rem;
  background: none;
  border: none;
  font-size: 2rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.detail-header {
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 1.5rem;
}

.detail-category {
  font-size: 0.8rem;
  color: var(--color-link-alt);
  font-weight: 600;
  text-transform: uppercase;
}

.detail-title {
  font-size: 1.75rem;
  color: var(--color-navy);
  margin: 0.75rem 0;
  line-height: 1.4;
}

.detail-date {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.detail-content {
  color: var(--color-text-secondary);
  line-height: 1.8;
  font-size: 1rem;
}

.detail-content :deep(h3) {
  color: var(--color-navy);
  margin: 1.5rem 0 0.75rem;
  font-size: 1.25rem;
}

.detail-content :deep(p) {
  margin-bottom: 1rem;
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

@media (max-width: 768px) {
  .articles-grid {
    grid-template-columns: 1fr;
  }
  .article-card {
    flex-direction: column;
  }
  .article-image {
    width: 100%;
    height: 160px;
  }
  .index-card {
    padding: 1.5rem 2rem;
  }
  .index-value {
    font-size: 2.5rem;
  }
}
</style>
