<template>
  <Transition name="modal">
    <div v-if="visible" class="draw-modal" @click.self="handleClose">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title">{{ currentStepTitle }}</h2>
          <div class="header-info">
            <span class="selection-count">已选 {{ currentSelectionCount }}/{{ requiredCount }}</span>
            <button class="close-btn" @click="handleClose">×</button>
          </div>
        </div>

        <div class="modal-body">
          <!-- 第一步：选择图卡 -->
          <div v-if="currentStep === 'graph'" class="card-grid">
            <div
              v-for="id in shuffledGraphIds"
              :key="`graph-${id}`"
              class="card-item"
              :class="{
                'card-item--selected': selectedGraphs.includes(id),
                'card-item--disabled': usedCards.graphs.has(id)
              }"
              @click="toggleGraph(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <img :src="getGraphBacksidePath()" alt="图卡背面" />
                </div>
                <div class="card-front">
                  <img :src="getGraphPath(id)" alt="图卡" />
                </div>
                <div v-if="selectedGraphs.includes(id)" class="selected-badge">
                  {{ selectedGraphs.indexOf(id) + 1 }}
                </div>
              </div>
            </div>
          </div>

          <!-- 第二步：选择字卡 -->
          <div v-if="currentStep === 'word'" class="card-grid">
            <div
              v-for="id in shuffledWordIds"
              :key="`word-${id}`"
              class="card-item"
              :class="{
                'card-item--selected': selectedWords.includes(id),
                'card-item--disabled': usedCards.words.has(id)
              }"
              @click="toggleWord(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <img :src="getWordBacksidePath()" alt="字卡背面" />
                </div>
                <div class="card-front">
                  <img :src="getWordPath(id)" alt="字卡" />
                </div>
                <div v-if="selectedWords.includes(id)" class="selected-badge">
                  {{ selectedWords.indexOf(id) + 1 }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button
            v-if="currentStep === 'graph'"
            class="action-btn primary"
            :disabled="selectedGraphs.length !== requiredCount"
            @click="nextStep"
          >
            确认图卡 ({{ selectedGraphs.length }}/{{ requiredCount }})
          </button>
          <button
            v-if="currentStep === 'word'"
            class="action-btn secondary"
            @click="prevStep"
          >
            返回修改图卡
          </button>
          <button
            v-if="currentStep === 'word'"
            class="action-btn primary"
            :disabled="selectedWords.length !== requiredCount"
            @click="completeSelection"
          >
            完成选择 ({{ selectedWords.length }}/{{ requiredCount }})
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { getWordPath, getGraphPath, getWordBacksidePath, getGraphBacksidePath } from '../config/cardPaths.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  requiredCount: {
    type: Number,
    default: 1
  },
  usedCards: {
    type: Object,
    default: () => ({ words: new Set(), graphs: new Set() })
  }
})

const emit = defineEmits(['complete', 'close', 'cancel'])

// 当前步骤：'graph' | 'word'（先选图卡，再选字卡）
const currentStep = ref('graph')
const selectedGraphs = ref([])
const selectedWords = ref([])
const shuffledGraphIds = ref([])
const shuffledWordIds = ref([])

// 当前步骤标题
const currentStepTitle = computed(() => {
  return currentStep.value === 'graph'
    ? `第一步：选择 ${props.requiredCount} 张图卡`
    : `第二步：选择 ${props.requiredCount} 张字卡`
})

// 当前选择数量
const currentSelectionCount = computed(() => {
  return currentStep.value === 'graph'
    ? selectedGraphs.value.length
    : selectedWords.value.length
})

// 监听 visible 变化，重置状态
watch(() => props.visible, (newVal) => {
  if (newVal) {
    resetState()
  }
})

// 重置状态
function resetState() {
  currentStep.value = 'graph'
  selectedGraphs.value = []
  selectedWords.value = []

  // Shuffle card display order
  shuffledGraphIds.value = shuffleArray([...Array(88)].map((_, i) => i + 1))
  shuffledWordIds.value = shuffleArray([...Array(88)].map((_, i) => i + 1))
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

// 切换图卡选择
function toggleGraph(id) {
  if (props.usedCards.graphs.has(id)) return

  const index = selectedGraphs.value.indexOf(id)
  if (index > -1) {
    // 已选中，取消选择
    selectedGraphs.value.splice(index, 1)
  } else if (selectedGraphs.value.length < props.requiredCount) {
    // 未选中且未达到上限，添加选择
    selectedGraphs.value.push(id)
  }
}

// 切换字卡选择
function toggleWord(id) {
  if (props.usedCards.words.has(id)) return

  const index = selectedWords.value.indexOf(id)
  if (index > -1) {
    // 已选中，取消选择
    selectedWords.value.splice(index, 1)
  } else if (selectedWords.value.length < props.requiredCount) {
    // 未选中且未达到上限，添加选择
    selectedWords.value.push(id)
  }
}

// 进入下一步（选择字卡）
function nextStep() {
  if (selectedGraphs.value.length === props.requiredCount) {
    currentStep.value = 'word'
  }
}

// 返回上一步
function prevStep() {
  currentStep.value = 'graph'
}

// 完成选择
function completeSelection() {
  if (selectedWords.value.length === props.requiredCount) {
    emit('complete', {
      graphs: [...selectedGraphs.value],
      words: [...selectedWords.value]
    })
    resetState()
  }
}

// 关闭模态窗口
function handleClose() {
  emit('cancel')  // 改为 cancel 事件，让父组件决定是否返回主界面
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
