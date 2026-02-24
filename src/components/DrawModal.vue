<template>
  <Transition name="modal">
    <div v-if="visible" class="draw-modal" @click.self="handleClose">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title">{{ currentStepTitle }}</h2>
          <div class="header-info">
            <span class="selection-count">已选 {{ currentSelectionCount }}</span>
            <button class="close-btn" @click="handleClose">×</button>
          </div>
        </div>

        <div class="modal-body">
          <!-- 第一步：选择第一种卡牌 -->
          <div v-if="currentStep === type1Key" class="card-grid">
            <div
              v-for="id in shuffledType1Ids"
              :key="`${type1Key}-${id}`"
              class="card-item"
              :class="{
                'card-item--selected': selectedType1.includes(id),
                'card-item--disabled': (usedCards[type1Key] || new Set()).has(id)
              }"
              @click="toggleType1(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <img :src="getCardBacksidePath(type1Key, deck)" alt="卡牌背面" />
                </div>
                <div class="card-front">
                  <img :src="getCardPath(type1Key, id, deck)" alt="卡牌" />
                </div>
                <div v-if="selectedType1.includes(id)" class="selected-badge">
                  {{ selectedType1.indexOf(id) + 1 }}
                </div>
              </div>
            </div>
          </div>

          <!-- 第二步：选择第二种卡牌 -->
          <div v-if="currentStep === type2Key" class="card-grid">
            <div
              v-for="id in shuffledType2Ids"
              :key="`${type2Key}-${id}`"
              class="card-item"
              :class="{
                'card-item--selected': selectedType2.includes(id),
                'card-item--disabled': (usedCards[type2Key] || new Set()).has(id)
              }"
              @click="toggleType2(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <img :src="getCardBacksidePath(type2Key, deck)" alt="卡牌背面" />
                </div>
                <div class="card-front">
                  <img :src="getCardPath(type2Key, id, deck)" alt="卡牌" />
                </div>
                <div v-if="selectedType2.includes(id)" class="selected-badge">
                  {{ selectedType2.indexOf(id) + 1 }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button
            v-if="currentStep === type1Key"
            class="action-btn primary"
            @click="nextStep"
          >
            下一步 (已选 {{ selectedType1.length }} 张)
          </button>
          <button
            v-if="currentStep === type2Key"
            class="action-btn secondary"
            @click="prevStep"
          >
            返回修改
          </button>
          <button
            v-if="currentStep === type2Key"
            class="action-btn primary"
            @click="completeSelection"
          >
            完成 (已选 {{ selectedType2.length }} 张)
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { getCardPath, getCardBacksidePath, CARD_DECKS } from '../config/cardPaths.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  deck: {
    type: Object,
    default: () => CARD_DECKS.OH_CARDS
  },
  usedCards: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['complete', 'close', 'cancel'])

// 获取卡组的两种类型
const type1Key = computed(() => props.deck?.types?.[0] ?? 'graph')
const type2Key = computed(() => props.deck?.types?.[1] ?? 'word')

// 获取当前步骤和对应的卡牌数据字典
const currentStep = ref('graph') // 初始值，会在resetState中更新
const selectedType1 = ref([])
const selectedType2 = ref([])
const shuffledType1Ids = ref([])
const shuffledType2Ids = ref([])

// 当前步骤标题
const currentStepTitle = computed(() => {
  if (currentStep.value === type1Key.value) {
    const folderName = props.deck[type1Key.value]?.path.split('/').pop() || type1Key.value
    return `第一步：选择${folderName}卡（可选任意数量）`
  } else {
    const folderName = props.deck[type2Key.value]?.path.split('/').pop() || type2Key.value
    return `第二步：选择${folderName}卡（可选任意数量）`
  }
})

// 当前选择数量
const currentSelectionCount = computed(() => {
  return currentStep.value === type1Key.value
    ? selectedType1.value.length
    : selectedType2.value.length
})

// 监听 visible 和 deck 变化，重置状态
watch([() => props.visible, () => props.deck], ([newVisible]) => {
  if (newVisible) {
    resetState()
  }
})

// 重置状态
function resetState() {
  const type1Config = props.deck[type1Key.value]
  const type2Config = props.deck[type2Key.value]
  
  const type1Count = type1Config?.count || 88
  const type2Count = type2Config?.count || 88
  const type1StartId = type1Config?.startId || 1
  const type2StartId = type2Config?.startId || 1

  currentStep.value = type1Key.value
  selectedType1.value = []
  selectedType2.value = []

  // Shuffle card display order based on actual card counts and starting IDs
  shuffledType1Ids.value = shuffleArray([...Array(type1Count)].map((_, i) => type1StartId + i))
  shuffledType2Ids.value = shuffleArray([...Array(type2Count)].map((_, i) => type2StartId + i))
}

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// 切换第一种卡牌选择
function toggleType1(id) {
  const usedSet = props.usedCards[type1Key.value] || new Set()
  if (usedSet.has(id)) return

  const index = selectedType1.value.indexOf(id)
  if (index > -1) {
    selectedType1.value.splice(index, 1)
  } else {
    selectedType1.value.push(id)
  }
}

// 切换第二种卡牌选择
function toggleType2(id) {
  const usedSet = props.usedCards[type2Key.value] || new Set()
  if (usedSet.has(id)) return

  const index = selectedType2.value.indexOf(id)
  if (index > -1) {
    selectedType2.value.splice(index, 1)
  } else {
    selectedType2.value.push(id)
  }
}

// 进入下一步
function nextStep() {
  currentStep.value = type2Key.value
}

// 返回上一步
function prevStep() {
  currentStep.value = type1Key.value
}

// 完成选择
function completeSelection() {
  const result = {
    [type1Key.value]: [...selectedType1.value],
    [type2Key.value]: [...selectedType2.value],
    [`${type1Key.value}Count`]: selectedType1.value.length,
    [`${type2Key.value}Count`]: selectedType2.value.length
  }
  emit('complete', result)
  resetState()
}

// 关闭模态窗口
function handleClose() {
  emit('cancel')
  resetState()
}
</script>

<style scoped>
.draw-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  overflow: hidden;
}

.modal-content {
  width: 95vw;
  height: 90vh;
  background: var(--bg-primary);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-header {
  padding: 24px 32px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}

.modal-title {
  font-size: 24px;
  font-weight: 500;
  color: var(--text-primary);
}

.header-info {
  display: flex;
  align-items: center;
  gap: 20px;
}

.selection-count {
  font-size: 16px;
  color: var(--accent);
  font-weight: 500;
  padding: 8px 16px;
  background: var(--bg-secondary);
  border-radius: 20px;
}

.close-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  font-size: 28px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.close-btn:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 32px;
  position: relative;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
  max-width: 1400px;
  margin: 0 auto;
}

.card-item {
  aspect-ratio: 2/3;
  perspective: 1000px;
  cursor: pointer;
  position: relative;
}

.card-item--disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.card-item--disabled:hover .card-inner {
  transform: none;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px var(--shadow-light);
}

.card-item:hover:not(.card-item--disabled) .card-inner {
  transform: scale(1.05);
  box-shadow: 0 8px 16px var(--shadow-medium);
}

.card-item--selected .card-inner {
  box-shadow: 0 0 0 3px var(--accent), 0 8px 16px var(--shadow-medium);
}

.card-back,
.card-front {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  backface-visibility: hidden;
  transition: all 0.6s ease;
}

.card-back {
  background: white;
  transform: rotateY(0deg);
}

.card-back img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-front {
  background: white;
  transform: rotateY(180deg);
  opacity: 0;
}

.card-item--selected .card-back {
  transform: rotateY(-180deg);
  opacity: 0;
}

.card-item--selected .card-front {
  transform: rotateY(0deg);
  opacity: 1;
}

.card-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.selected-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 28px;
  height: 28px;
  background: var(--accent);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.modal-footer {
  padding: 20px 32px;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: center;
  gap: 16px;
  flex-shrink: 0;
  background: var(--bg-secondary);
}

.action-btn {
  padding: 14px 32px;
  border-radius: 30px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid var(--border-color);
}

.action-btn.primary {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.action-btn.primary:hover:not(:disabled) {
  background: #555;
  border-color: #555;
  transform: translateY(-2px);
}

.action-btn.primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.action-btn.secondary {
  background: white;
  color: var(--text-primary);
}

.action-btn.secondary:hover {
  background: var(--bg-secondary);
  transform: translateY(-2px);
}

/* 模态窗口过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9);
}

/* 响应式 */
@media (max-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: 12px;
  }

  .modal-header {
    padding: 16px 20px;
  }

  .modal-title {
    font-size: 18px;
  }

  .modal-body {
    padding: 20px;
  }

  .modal-footer {
    flex-direction: column;
    padding: 16px 20px;
  }

  .action-btn {
    width: 100%;
  }
}
</style>
