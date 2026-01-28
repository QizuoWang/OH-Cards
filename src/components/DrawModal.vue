<template>
  <Transition name="modal">
    <div v-if="visible" class="draw-modal" @click.self="handleClose">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title">{{ currentStepTitle }}</h2>
          <button class="close-btn" @click="handleClose">×</button>
        </div>

        <div class="modal-body">
          <!-- 第一步：选择字卡 -->
          <div v-if="currentStep === 'word'" class="card-grid">
            <div
              v-for="id in 88"
              :key="`word-${id}`"
              class="card-item"
              :class="{ 
                'card-item--flipped': selectedWordId === id,
                'card-item--disabled': props.usedCards.words.has(id)
              }"
              @click="selectWord(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <div class="card-back-pattern">字</div>
                </div>
                <div class="card-front">
                  <img :src="getWordPath(id)" alt="字卡" />
                </div>
              </div>
            </div>
          </div>

          <!-- 第二步：选择图卡 -->
          <div v-if="currentStep === 'graph'" class="card-grid">
            <div
              v-for="id in 88"
              :key="`graph-${id}`"
              class="card-item"
              :class="{ 
                'card-item--flipped': selectedGraphId === id,
                'card-item--disabled': props.usedCards.graphs.has(id)
              }"
              @click="selectGraph(id)"
            >
              <div class="card-inner">
                <div class="card-back">
                  <div class="card-back-pattern">图</div>
                </div>
                <div class="card-front">
                  <img :src="getGraphPath(id)" alt="图卡" />
                </div>
              </div>
            </div>
          </div>

          <!-- 显示已选择的卡牌 -->
          <div v-if="selectedWordId && currentStep === 'word'" class="selected-preview">
            <p>已选择字卡 #{{ selectedWordId }}</p>
          </div>
          <div v-if="selectedGraphId && currentStep === 'graph'" class="selected-preview">
            <p>已选择图卡 #{{ selectedGraphId }}</p>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  slotIndex: {
    type: Number,
    default: null
  },
  usedCards: {
    type: Object,
    default: () => ({ words: new Set(), graphs: new Set() })
  }
})

const emit = defineEmits(['complete', 'close'])

// 当前步骤：'word' | 'graph'
const currentStep = ref('word')
const selectedWordId = ref(null)
const selectedGraphId = ref(null)

// 当前步骤标题
const currentStepTitle = computed(() => {
  return currentStep.value === 'word' ? '请选择一张字卡' : '请选择一张图卡'
})

// 监听 visible 变化，重置状态
watch(() => props.visible, (newVal) => {
  if (newVal) {
    resetState()
  }
})

// 重置状态
function resetState() {
  currentStep.value = 'word'
  selectedWordId.value = null
  selectedGraphId.value = null
}

// 选择字卡
function selectWord(id) {
  if (selectedWordId.value) return // 已选择，不能再选
  if (props.usedCards.words.has(id)) return // 已使用的卡牌，不能再选

  selectedWordId.value = id
  currentStep.value = 'graph'
}

// 选择图卡
function selectGraph(id) {
  if (selectedGraphId.value) return // 已选择，不能再选
  if (props.usedCards.graphs.has(id)) return // 已使用的卡牌，不能再选

  selectedGraphId.value = id
  emit('complete', {
    wordId: selectedWordId.value,
    graphId: selectedGraphId.value
  })
  resetState()
}

// 关闭模态窗口
function handleClose() {
  emit('close')
  resetState()
}

// 获取字卡路径
function getWordPath(id) {
  return `/images/words/${id}.png`
}

// 获取图卡路径
function getGraphPath(id) {
  return `/images/graphs/${id}.jpg`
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
}

.card-item--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.card-item--disabled:hover .card-back {
  transform: none;
  box-shadow: 0 4px 8px var(--shadow-light);
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.card-item--flipped .card-inner {
  transform: rotateY(180deg);
}

.card-back,
.card-front {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px var(--shadow-light);
}

.card-back {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.card-item:hover .card-back {
  box-shadow: 0 8px 16px var(--shadow-medium);
  transform: scale(1.05);
}

.card-back-pattern {
  font-size: 32px;
  font-weight: bold;
  color: white;
  opacity: 0.9;
}

.card-front {
  background: white;
  transform: rotateY(180deg);
}

.card-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.selected-preview {
  position: fixed;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  padding: 16px 32px;
  background: var(--accent);
  color: white;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 500;
  box-shadow: 0 8px 16px var(--shadow-medium);
  animation: slideUp 0.3s ease;
  display: none;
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
}
</style>
