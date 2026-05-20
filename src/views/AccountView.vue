<template>
  <div class="account-view">
    <div class="container account-layout">
      <!-- Tab Sidebar -->
      <div class="account-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="tab-item"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          <el-icon><component :is="tab.icon" /></el-icon>
          <span>{{ tab.label }}</span>
        </button>
      </div>

      <!-- Tab Content -->
      <div class="account-content">
        <!-- Overview -->
        <div v-if="activeTab === 'overview'" class="tab-panel">
          <div class="profile-header">
            <el-avatar :size="72" class="avatar">U</el-avatar>
            <div class="profile-info">
              <h2>用户昵称</h2>
              <span class="vip-badge">VIP 3</span>
            </div>
          </div>
          <div class="overview-cards">
            <div class="ov-card">
              <span class="ov-label">余额</span>
              <span class="ov-value">¥128,500</span>
            </div>
            <div class="ov-card">
              <span class="ov-label">冻结</span>
              <span class="ov-value frozen">¥15,000</span>
            </div>
            <div class="ov-card">
              <span class="ov-label">积分</span>
              <span class="ov-value points">25,800</span>
            </div>
          </div>
          <div class="quick-actions">
            <el-button size="default">充值</el-button>
            <el-button size="default">提现</el-button>
            <el-button size="default">转账</el-button>
            <el-button size="default">兑换</el-button>
          </div>
        </div>

        <!-- Funds -->
        <div v-if="activeTab === 'funds'" class="tab-panel">
          <div class="funds-balance">
            <span class="balance-label">可用余额</span>
            <span class="balance-value">¥128,500.00</span>
          </div>
          <el-table :data="transactions" stripe>
            <el-table-column prop="date" label="时间" width="160" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="description" label="描述" />
            <el-table-column prop="amount" label="金额" width="120">
              <template #default="{ row }">
                <span :class="row.amount > 0 ? 'amount-positive' : 'amount-negative'">
                  {{ row.amount > 0 ? '+' : '' }}{{ row.amount.toLocaleString() }}
                </span>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!-- Assets -->
        <div v-if="activeTab === 'assets'" class="tab-panel">
          <h3 class="panel-title">持有腕表</h3>
          <div class="asset-grid">
            <div v-for="n in 3" :key="n" class="asset-card">
              <div class="asset-image skeleton" />
              <div class="asset-info">
                <p class="asset-name">Rolex Submariner</p>
                <p class="asset-value">估值: ¥85,000</p>
              </div>
            </div>
          </div>

          <h3 class="panel-title mt">优惠券</h3>
          <div class="coupon-list">
            <div v-for="n in 2" :key="n" class="coupon-card">
              <div class="coupon-left">
                <span class="coupon-amount">¥500</span>
                <span class="coupon-condition">满10,000可用</span>
              </div>
              <div class="coupon-right">
                <p class="coupon-name">新用户优惠券</p>
                <p class="coupon-expire">2024-12-31 到期</p>
              </div>
            </div>
          </div>

          <h3 class="panel-title mt">礼品卡</h3>
          <p class="empty-hint">暂无礼品卡</p>
        </div>

        <!-- Tasks -->
        <div v-if="activeTab === 'tasks'" class="tab-panel">
          <h3 class="panel-title">每日任务</h3>
          <div class="task-list">
            <div v-for="task in dailyTasks" :key="task.name" class="task-item">
              <div class="task-info">
                <p class="task-name">{{ task.name }}</p>
                <p class="task-reward">+{{ task.reward }} 积分</p>
              </div>
              <div class="task-progress">
                <el-progress
                  :percentage="task.progress"
                  :stroke-width="8"
                  :show-text="false"
                  color="#c9a84c"
                />
                <span class="task-status">{{ task.current }}/{{ task.total }}</span>
              </div>
            </div>
          </div>

          <h3 class="panel-title mt">成就任务</h3>
          <div class="task-list">
            <div v-for="task in achievementTasks" :key="task.name" class="task-item">
              <div class="task-info">
                <p class="task-name">{{ task.name }}</p>
                <p class="task-reward">+{{ task.reward }} 积分</p>
              </div>
              <div class="task-progress">
                <el-progress
                  :percentage="task.progress"
                  :stroke-width="8"
                  :show-text="false"
                  color="#c9a84c"
                />
                <span class="task-status">{{ task.current }}/{{ task.total }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Check-in -->
        <div v-if="activeTab === 'checkin'" class="tab-panel">
          <div class="checkin-header">
            <h3>每日签到</h3>
            <span class="checkin-streak">已连续签到 <strong>7</strong> 天</span>
          </div>

          <div class="calendar-grid">
            <div class="calendar-header">
              <span v-for="d in ['一', '二', '三', '四', '五', '六', '日']" :key="d" class="cal-day-name">
                {{ d }}
              </span>
            </div>
            <div class="calendar-body">
              <div
                v-for="day in calendarDays"
                :key="day.date"
                class="cal-day"
                :class="{
                  checked: day.checked,
                  today: day.today,
                  empty: !day.date,
                }"
              >
                {{ day.date || '' }}
              </div>
            </div>
          </div>

          <el-button class="checkin-btn" size="large" type="primary">
            立即签到
          </el-button>

          <div class="reward-rules">
            <h4>签到奖励规则</h4>
            <ul>
              <li>每日签到：+10 积分</li>
              <li>连续7天：+50 额外积分</li>
              <li>连续30天：+200 额外积分 + 优惠券</li>
            </ul>
          </div>
        </div>

        <!-- VIP -->
        <div v-if="activeTab === 'vip'" class="tab-panel">
          <div class="vip-cards">
            <div
              v-for="level in vipLevels"
              :key="level.name"
              class="vip-card"
              :class="{ current: level.current }"
            >
              <div class="vip-header">
                <span class="vip-name">{{ level.name }}</span>
                <span class="vip-discount">{{ level.discount }}</span>
              </div>
              <el-progress
                :percentage="level.progress"
                :stroke-width="10"
                :show-text="false"
                color="#c9a84c"
              />
              <span class="vip-exp">{{ level.exp }}</span>
              <ul class="vip-perks">
                <li v-for="perk in level.perks" :key="perk">{{ perk }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Security -->
        <div v-if="activeTab === 'security'" class="tab-panel">
          <div class="security-list">
            <div v-for="item in securityItems" :key="item.label" class="security-item">
              <div class="sec-info">
                <el-icon :size="20"><component :is="item.icon" /></el-icon>
                <div>
                  <p class="sec-label">{{ item.label }}</p>
                  <p class="sec-desc">{{ item.desc }}</p>
                </div>
              </div>
              <el-switch
                v-if="item.type === 'switch'"
                v-model="item.enabled"
                active-color="#c9a84c"
              />
              <el-button v-else size="small">修改</el-button>
            </div>
          </div>
        </div>

        <!-- Help -->
        <div v-if="activeTab === 'help'" class="tab-panel">
          <div class="help-grid">
            <div class="help-card">
              <h3>常见问题</h3>
              <div class="faq-list">
                <div
                  v-for="(faq, idx) in helpFaqs"
                  :key="idx"
                  class="faq-item"
                >
                  <button
                    class="faq-question"
                    @click="openHelpFaq = openHelpFaq === idx ? null : idx"
                  >
                    {{ faq.q }}
                    <el-icon>
                      <ArrowDown v-if="openHelpFaq !== idx" />
                      <ArrowUp v-else />
                    </el-icon>
                  </button>
                  <div v-if="openHelpFaq === idx" class="faq-answer">
                    {{ faq.a }}
                  </div>
                </div>
              </div>
            </div>
            <div class="help-card">
              <h3>联系客服</h3>
              <div class="contact-info">
                <p><strong>在线客服：</strong>7x24小时</p>
                <p><strong>客服电话：</strong>400-888-8865</p>
                <p><strong>邮箱：</strong>support@rolex8865.com</p>
                <el-button type="primary" class="contact-btn" size="large">
                  在线咨询
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import {
  House, Money, Goods, Trophy, Calendar,
  Medal, Lock, QuestionFilled, ArrowDown, ArrowUp,
  Key, Iphone, Message, Connection,
} from '@element-plus/icons-vue'

const tabs = [
  { key: 'overview', label: '总览', icon: House },
  { key: 'funds', label: '资金', icon: Money },
  { key: 'assets', label: '资产', icon: Goods },
  { key: 'tasks', label: '任务', icon: Trophy },
  { key: 'checkin', label: '签到', icon: Calendar },
  { key: 'vip', label: 'VIP', icon: Medal },
  { key: 'security', label: '安全', icon: Lock },
  { key: 'help', label: '帮助', icon: QuestionFilled },
]

const activeTab = ref('overview')

/* Funds Data */
const transactions = ref([
  { date: '2024-01-15 14:30', type: '购买', description: 'Rolex Submariner', amount: -85000 },
  { date: '2024-01-14 10:00', type: '充值', description: '银行卡充值', amount: 200000 },
  { date: '2024-01-13 16:20', type: '退款', description: '订单退款', amount: 12500 },
  { date: '2024-01-12 09:00', type: '签到', description: '签到奖励', amount: 100 },
])

/* Tasks */
const dailyTasks = ref([
  { name: '每日签到', reward: 10, progress: 100, current: 1, total: 1 },
  { name: '浏览3件商品', reward: 20, progress: 66, current: 2, total: 3 },
  { name: '分享1件商品', reward: 30, progress: 0, current: 0, total: 1 },
])

const achievementTasks = ref([
  { name: '首次购买', reward: 500, progress: 100, current: 1, total: 1 },
  { name: '累计消费10万', reward: 1000, progress: 85, current: 85000, total: 100000 },
  { name: '邀请5位好友', reward: 2000, progress: 40, current: 2, total: 5 },
])

/* Calendar */
const calendarDays = ref(
  Array.from({ length: 35 }, (_, i) => {
    const date = i < 2 ? null : i - 1
    if (!date || date > 31) return { date: null, checked: false, today: false, empty: true }
    return {
      date,
      checked: date <= 15,
      today: date === 15,
      empty: false,
    }
  })
)

/* VIP */
const vipLevels = ref([
  {
    name: 'V1 · 铜牌会员',
    discount: '9.8折',
    progress: 100,
    exp: '0/1,000 经验',
    current: false,
    perks: ['生日礼遇', '专属客服'],
  },
  {
    name: 'V2 · 银牌会员',
    discount: '9.5折',
    progress: 100,
    exp: '1,000/5,000 经验',
    current: false,
    perks: ['优先发货', '月度优惠券'],
  },
  {
    name: 'V3 · 金牌会员',
    discount: '9.0折',
    progress: 60,
    exp: '3,000/5,000 经验',
    current: true,
    perks: ['专属折扣', '新品预览', '免费保养'],
  },
  {
    name: 'V4 · 铂金会员',
    discount: '8.5折',
    progress: 0,
    exp: '0/20,000 经验',
    current: false,
    perks: ['私人顾问', '拍卖优先', '免费鉴定'],
  },
  {
    name: 'V5 · 钻石会员',
    discount: '8.0折',
    progress: 0,
    exp: '0/50,000 经验',
    current: false,
    perks: ['全部特权', '年度晚宴', '限量专享'],
  },
])

/* Security */
const securityItems = reactive([
  { label: '登录密码', desc: '已设置', icon: Key, type: 'button' },
  { label: '绑定手机', desc: '138****5678', icon: Iphone, type: 'button' },
  { label: '绑定邮箱', desc: '未绑定', icon: Message, type: 'button' },
  { label: '谷歌验证', desc: '二次验证保护', icon: Connection, type: 'switch', enabled: false },
  { label: '登录记录', desc: '查看最近登录', icon: Lock, type: 'button' },
])

/* Help */
const openHelpFaq = ref(null)

const helpFaqs = ref([
  { q: '如何充值？', a: '进入资金页面，点击充值按钮，选择支付方式进行充值。' },
  { q: '如何提现？', a: '进入资金页面，点击提现按钮，输入提现金额和收款账户。' },
  { q: '如何修改密码？', a: '进入安全设置，点击登录密码的修改按钮。' },
  { q: '如何联系客服？', a: '点击在线咨询按钮或拨打400-888-8865。' },
])
</script>

<style scoped>
.account-view {
  background: var(--color-bg);
  min-height: calc(100vh - 64px);
  padding: 2rem 0;
}

.account-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 1.5rem;
}

/* Tabs */
.account-tabs {
  background: var(--color-white);
  border-radius: var(--radius-card);
  padding: 0.5rem;
  box-shadow: var(--shadow-card);
  height: fit-content;
  position: sticky;
  top: 80px;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  border: none;
  background: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  transition: all var(--transition-fast);
}

.tab-item:hover {
  background: var(--color-bg);
}

.tab-item.active {
  background: rgba(201, 168, 76, 0.1);
  color: var(--color-gold-accent);
  font-weight: 600;
}

/* Content */
.account-content {
  background: var(--color-white);
  border-radius: var(--radius-card);
  padding: 2rem;
  box-shadow: var(--shadow-card);
}

.tab-panel {
  animation: fadeIn 0.2s ease-out;
}

/* Overview */
.profile-header {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2rem;
}

.avatar {
  background: var(--color-gold-accent) !important;
  font-size: 1.5rem;
}

.profile-info h2 {
  font-size: 1.25rem;
  margin-bottom: 0.25rem;
}

.vip-badge {
  display: inline-block;
  padding: 0.15rem 0.75rem;
  background: linear-gradient(135deg, #c9a84c, #f59e0b);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: var(--radius-full);
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.ov-card {
  background: var(--color-bg);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ov-label {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.ov-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-navy);
}

.ov-value.frozen {
  color: var(--color-text-muted);
}

.ov-value.points {
  color: var(--color-gold-accent);
}

.quick-actions {
  display: flex;
  gap: 0.75rem;
}

/* Funds */
.funds-balance {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: var(--color-bg);
  border-radius: var(--radius-card);
}

.balance-label {
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.balance-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--color-navy);
  font-family: var(--font-serif);
}

.amount-positive { color: var(--color-green); font-weight: 600; }
.amount-negative { color: var(--color-red); font-weight: 600; }

/* Assets */
.panel-title {
  font-size: 1.125rem;
  margin-bottom: 1rem;
}

.panel-title.mt {
  margin-top: 2rem;
}

.asset-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.asset-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  overflow: hidden;
}

.asset-image {
  aspect-ratio: 1;
}

.asset-info {
  padding: 0.75rem;
}

.asset-name {
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.asset-value {
  font-size: 0.8rem;
  color: var(--color-gold-accent);
}

/* Coupons */
.coupon-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.coupon-card {
  display: flex;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  overflow: hidden;
}

.coupon-left {
  width: 120px;
  background: linear-gradient(135deg, #c9a84c, #f59e0b);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.coupon-amount {
  font-size: 1.5rem;
  font-weight: 700;
}

.coupon-condition {
  font-size: 0.75rem;
  opacity: 0.8;
}

.coupon-right {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coupon-name {
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.coupon-expire {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

.empty-hint {
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

/* Tasks */
.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
}

.task-name {
  font-weight: 500;
  margin-bottom: 0.25rem;
}

.task-reward {
  font-size: 0.8rem;
  color: var(--color-gold-accent);
}

.task-progress {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 200px;
}

.task-status {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  white-space: nowrap;
}

/* Check-in */
.checkin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.checkin-streak {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
}

.checkin-streak strong {
  color: var(--color-gold-accent);
  font-size: 1.25rem;
}

.calendar-grid {
  margin-bottom: 1.5rem;
}

.calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  margin-bottom: 0.5rem;
}

.cal-day-name {
  font-size: 0.8rem;
  color: var(--color-text-muted);
  padding: 0.5rem 0;
}

.calendar-body {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.cal-day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.cal-day.checked {
  background: rgba(201, 168, 76, 0.1);
  color: var(--color-gold-accent);
  font-weight: 600;
}

.cal-day.today {
  background: var(--color-gold-accent);
  color: #fff;
  font-weight: 600;
}

.cal-day.empty {
  visibility: hidden;
}

.checkin-btn {
  width: 100%;
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
  margin-bottom: 2rem;
}

.reward-rules {
  background: var(--color-bg);
  border-radius: var(--radius-card);
  padding: 1.5rem;
}

.reward-rules h4 {
  margin-bottom: 0.75rem;
  font-size: 1rem;
}

.reward-rules ul {
  padding-left: 1.25rem;
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  line-height: 2;
}

/* VIP */
.vip-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.vip-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  padding: 1.5rem;
  transition: all var(--transition-base);
}

.vip-card.current {
  border-color: var(--color-gold-accent);
  box-shadow: 0 0 0 1px var(--color-gold-accent);
}

.vip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.vip-name {
  font-weight: 600;
  font-size: 0.9rem;
}

.vip-discount {
  color: var(--color-gold-accent);
  font-weight: 600;
  font-size: 0.85rem;
}

.vip-exp {
  display: block;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  margin-top: 0.5rem;
  margin-bottom: 0.75rem;
}

.vip-perks {
  padding-left: 1rem;
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  line-height: 1.8;
}

/* Security */
.security-list {
  display: flex;
  flex-direction: column;
}

.security-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  border-bottom: 1px solid var(--color-border);
}

.security-item:last-child {
  border-bottom: none;
}

.sec-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sec-label {
  font-weight: 500;
  margin-bottom: 0.15rem;
}

.sec-desc {
  font-size: 0.8rem;
  color: var(--color-text-muted);
}

/* Help */
.help-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.help-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-card);
  padding: 1.5rem;
}

.help-card h3 {
  font-size: 1.125rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
}

.faq-list .faq-item {
  border-bottom: 1px solid var(--color-border);
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.875rem;
  color: var(--color-navy);
  text-align: left;
}

.faq-answer {
  padding-bottom: 0.75rem;
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: 0.9rem;
  color: var(--color-text-secondary);
}

.contact-btn {
  margin-top: 0.5rem;
  background: var(--color-gold-accent) !important;
  border-color: var(--color-gold-accent) !important;
}

@media (max-width: 768px) {
  .account-layout {
    grid-template-columns: 1fr;
  }
  .account-tabs {
    display: flex;
    overflow-x: auto;
    position: static;
    gap: 0;
  }
  .tab-item {
    white-space: nowrap;
    flex-direction: column;
    gap: 0.25rem;
    font-size: 0.75rem;
    padding: 0.5rem 0.75rem;
  }
  .overview-cards {
    grid-template-columns: 1fr;
  }
  .asset-grid {
    grid-template-columns: 1fr;
  }
  .help-grid {
    grid-template-columns: 1fr;
  }
  .quick-actions {
    flex-wrap: wrap;
  }
}
</style>
