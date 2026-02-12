<template>
  <div class="pair-count-selector">
    <div class="selector-header">
      <h1 class="title">选择卡牌数量</h1>
      <p class="subtitle">{{ selectedDeck.name }} - 选择要使用的卡牌对数</p>
    </div>

    <div class="pair-options">
      <div
        v-for="option in pairOptions"
        :key="option"
        class="pair-option"
        :class="{ active: selectedCount === option }"
        @click="selectOption(option)"
      >
        <div class="option-number">{{ option }}</div>
        <div class="option-label">{{ option === 1 ? '对卡牌' : '对卡牌' }}</div>
      </div>
    </div>

    <div class="custom-section">
      <div class="divider">或自定义数量</div>
      <div class="custom-input-group">
        <input
          v-model.number="selectedCount"
          type="range"
          min="1"
          max="20"
          class="custom-input"
        />
        <div class="custom-display">{{ selectedCount }} 对</div>
      </div>
    </div>

    <div class="button-group">
      <button class="btn-back" @click="goBack">返回</button>
      <button class="btn-continue" @click="confirmSelection">开始咨询</button>
    </div>

    <div class="footer">
      <p class="footer-text">更多对数意味着更深入的咨询</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  selectedDeck: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['back', 'select'])

const pairOptions = [1, 2, 3, 4, 5, 6]
const selectedCount = ref(3)

const finalCount = computed(() => {
  return selectedCount.value
})

function selectOption(option) {
  selectedCount.value = option
}

function confirmSelection() {
  emit('select', finalCount.value)
}

function goBack() {
  emit('back')
}
</script>

<style scoped>
.pair-count-selector {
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
  margin-bottom: 50px;
  animation: slideUp 0.6s ease;
}

.title {
  font-size: 44px;
  font-weight: 300;
  color: var(--text-primary);
  margin-bottom: 10px;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 18px;
  color: var(--text-secondary);
  font-weight: 300;
}

.pair-options {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
  margin-bottom: 50px;
  animation: slideUp 0.6s ease 0.2s backwards;
}

.pair-option {
  width: 120px;
  padding: 30px 20px;
  background: var(--bg-primary);
  border: 2px solid var(--border-color);
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.pair-option:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.pair-option.active {
  background: var(--accent);
  border-color: var(--accent);
  color: white;
}

.option-number {
  font-size: 36px;
  font-weight: 500;
  margin-bottom: 8px;
}

.option-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 300;
}

.pair-option.active .option-label {
  color: white;
}

.custom-section {
  margin-bottom: 50px;
  animation: slideUp 0.6s ease 0.3s backwards;
}

.divider {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 24px;
  font-size: 14px;
  font-weight: 300;
}

.custom-input-group {
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: center;
}

.custom-input {
  width: 300px;
  height: 6px;
  cursor: pointer;
  accent-color: var(--accent);
}

.custom-display {
  min-width: 60px;
  text-align: center;
  font-size: 18px;
  font-weight: 500;
  color: var(--text-primary);
}

.button-group {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  animation: slideUp 0.6s ease 0.4s backwards;
}

.btn-back,
.btn-continue {
  padding: 14px 40px;
  font-size: 16px;
  font-weight: 500;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: var(--bg-primary);
  color: var(--text-primary);
}

.btn-back:hover {
  border-color: var(--text-primary);
  transform: translateY(-2px);
}

.btn-continue {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-continue:hover {
  background: var(--accent);
  color: white;
  transform: translateY(-2px);
}

.footer {
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}

.footer-text {
  margin: 0;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .pair-options {
    grid-template-columns: repeat(3, 1fr);
  }

  .pair-option {
    width: 100px;
  }

  .custom-input {
    width: 200px;
  }
}
</style>
