<template>
  <div class="spread-selector">
    <div class="selector-header">
      <h1 class="title">Digital OH Consultant</h1>
      <p class="subtitle">OH卡数字咨询师</p>
    </div>

    <div class="spread-cards">
      <div
        v-for="spread in spreads"
        :key="spread.id"
        class="spread-card"
        @click="selectSpread(spread)"
      >
        <div class="card-icon">
          <div class="icon-slots">
            <span
              v-for="i in spread.slots"
              :key="i"
              class="icon-slot"
            ></span>
          </div>
        </div>
        <h2 class="card-title">{{ spread.name }}</h2>
        <p class="card-description">{{ spread.description }}</p>
        <div class="card-meta">{{ spread.slots }} 张卡牌</div>
      </div>
    </div>

    <div class="footer">
      <p class="footer-text">点击选择牌阵开始咨询</p>
    </div>
  </div>
</template>

<script setup>
import { getAllSpreads } from '../config/spreads.js'

const spreads = getAllSpreads()

const emit = defineEmits(['select'])

function selectSpread(spread) {
  emit('select', spread)
}
</script>

<style scoped>
.spread-selector {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: var(--bg-primary);
}

.selector-header {
  text-align: center;
  margin-bottom: 60px;
  animation: slideUp 0.6s ease;
}

.title {
  font-size: 48px;
  font-weight: 300;
  color: var(--text-primary);
  margin-bottom: 10px;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 20px;
  color: var(--text-secondary);
  font-weight: 300;
}

.spread-cards {
  display: flex;
  gap: 40px;
  margin-bottom: 40px;
  animation: slideUp 0.6s ease 0.2s backwards;
}

.spread-card {
  width: 280px;
  padding: 40px 30px;
  background: var(--bg-primary);
  border: 2px solid var(--border-color);
  border-radius: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.spread-card:hover {
  transform: translateY(-8px);
  border-color: var(--accent);
  box-shadow: 0 12px 24px var(--shadow-medium);
}

.card-icon {
  margin-bottom: 24px;
}

.icon-slots {
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
}

.icon-slot {
  width: 40px;
  height: 56px;
  background: var(--bg-secondary);
  border: 2px solid var(--border-color);
  border-radius: 6px;
  display: inline-block;
  transition: all 0.3s ease;
}

.spread-card:hover .icon-slot {
  border-color: var(--accent);
  background: var(--accent);
}

.card-title {
  font-size: 24px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.card-description {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 16px;
  line-height: 1.6;
}

.card-meta {
  font-size: 13px;
  color: var(--accent);
  font-weight: 500;
}

.footer {
  animation: fadeIn 0.6s ease 0.4s backwards;
}

.footer-text {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 响应式 */
@media (max-width: 1024px) {
  .spread-cards {
    flex-direction: column;
    gap: 20px;
  }

  .spread-card {
    width: 100%;
    max-width: 400px;
  }
}
</style>
