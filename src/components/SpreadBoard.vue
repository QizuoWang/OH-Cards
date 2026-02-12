<template>
  <div class="spread-board" ref="boardRef">
    <div class="board-header">
      <h2 class="board-title">{{ spread.name }}</h2>
      <p class="board-description">{{ spread.description }}</p>
    </div>

    <!-- 自由画布区域 -->
    <div class="board-canvas screenshot-area" @dragover="handleDragOver" @drop="handleDrop">
      <!-- 网格背景 -->
      <div class="canvas-grid"></div>
      
      <!-- 已放置的配对卡牌 -->
      <PlacedPair
        v-for="pair in placedPairs"
        :key="pair.id"
        :pair="pair"
        :maxPairs="spread.pairCount || spread.slots"
        @update-position="handleUpdatePairPosition"
        @remove="handleRemovePlacedPair"
      />

      <!-- 空状态消息 -->
      <div v-if="placedPairs.length === 0" class="canvas-empty">
        <p>从下方暂存区拖拽配对到此处</p>
      </div>
    </div>

    <!-- 卡牌暂存区 -->
    <CardStaging
      :graphs="stagingCards.graphs"
      :words="stagingCards.words"
      :pairs="cardPairs"
      :requiredCount="spread.slots"
      :hasPairedCards="hasPairedCards"
      @create-pair="handleCreatePair"
      @unpair-all="handleUnpairAll"
    />

    <ActionBar
      @back="handleBack"
      @reset="handleReset"
      @browse="showBrowser = true"
      @save="handleSave"
    />

    <!-- 抽牌模态窗口 -->
    <DrawModal
      :visible="showDrawModal"
      :requiredCount="spread.slots"
      :usedCards="usedCards"
      @complete="handleDrawComplete"
      @cancel="handleDrawCancel"
      @close="showDrawModal = false"
    />

    <!-- 卡片浏览器 -->
    <CardBrowser
      :visible="showBrowser"
      @close="showBrowser = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PlacedPair from './PlacedPair.vue'
import ActionBar from './ActionBar.vue'
import DrawModal from './DrawModal.vue'
import CardStaging from './CardStaging.vue'
import CardBrowser from './CardBrowser.vue'
import { useScreenshot } from '../composables/useScreenshot.js'

const props = defineProps({
  spread: {
    type: Object,
    required: true
  },
  placedPairs: {
    type: Array,
    required: true
  },
  stagingCards: {
    type: Object,
    required: true
  },
  cardPairs: {
    type: Array,
    required: true
  },
  usedCards: {
    type: Object,
    required: true
  },
  hasPairedCards: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits([
  'back',
  'reset',
  'addToStaging',
  'createPair',
  'placePairOnCanvas',
  'updatePlacedPairPosition',
  'removePlacedPair',
  'unpairAllIncludingPlaced'
])

// 截图功能
const { captureElement } = useScreenshot()

// 模态窗口状态
const showDrawModal = ref(false)
const showBrowser = ref(false)

// 桌面引用（用于截图）
const boardRef = ref(null)
const boardCanvasRef = ref(null)

// 拖拽状态
const draggedPairId = ref(null)

// 进入牌阵时自动弹出抽牌窗口
onMounted(() => {
  // 如果暂存区没有卡牌，自动打开抽牌窗口
  if (props.stagingCards.graphs.length === 0 && props.stagingCards.words.length === 0) {
    showDrawModal.value = true
  }
  boardCanvasRef.value = boardRef.value?.querySelector('.board-canvas')
})

// 抽牌完成 - 图卡和字卡都放入暂存区
function handleDrawComplete({ graphs, words }) {
  emit('addToStaging', graphs, words)
  showDrawModal.value = false
}

// 抽牌取消 - 如果暂存区为空，返回主界面
function handleDrawCancel() {
  if (props.stagingCards.graphs.length === 0 && props.stagingCards.words.length === 0) {
    emit('back')
  } else {
    showDrawModal.value = false
  }
}

// 创建配对
function handleCreatePair({ graphId, wordId }) {
  emit('createPair', graphId, wordId)
}

// 处理拖拽悬停
function handleDragOver(e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  e.currentTarget.classList.add('drag-over')
}

// 处理放置配对到画布
function handleDrop(e) {
  e.preventDefault()
  e.currentTarget.classList.remove('drag-over')

  try {
    const data = JSON.parse(e.dataTransfer.getData('application/json'))
    
    if (data.type === 'cardPair') {
      const canvas = e.currentTarget
      const rect = canvas.getBoundingClientRect()
      
      // 计算相对于canvas的位置（百分比）
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      
      // 确保在边界内
      const clampedX = Math.max(0, Math.min(100, x))
      const clampedY = Math.max(0, Math.min(100, y))
      
      // 放置配对
      emit('placePairOnCanvas', {
        pairId: data.pairId,
        x: clampedX,
        y: clampedY
      })
    }
  } catch (err) {
    console.error('Drop error:', err)
  }
}

// 更新已放置配对的位置
function handleUpdatePairPosition(data) {
  emit('updatePlacedPairPosition', data)
}

// 移除已放置的配对
function handleRemovePlacedPair(pairId) {
  emit('removePlacedPair', pairId)
}

// 取消所有配对
function handleUnpairAll() {
  emit('unpairAllIncludingPlaced')
}

// 返回
function handleBack() {
  if (confirm('确定要返回吗？当前牌阵将被清空。')) {
    emit('back')
  }
}

// 重置
function handleReset() {
  if (confirm('确定要重置当前牌阵吗？')) {
    emit('reset')
    // 重置后自动弹出抽牌窗口
    showDrawModal.value = true
  }
}

// 保存图片
async function handleSave() {
  const success = await captureElement(boardRef, `${props.spread.name}_牌阵`)
  if (success) {
    console.log('保存成功')
  } else {
    alert('保存失败，请重试')
  }
}
</script>

<style scoped>
.spread-board {
  width: 100%;
  min-height: 100vh;
  background: var(--bg-primary);
  position: relative;
  overflow-x: hidden;
  padding-bottom: 280px; /* 为暂存区和操作栏留出空间 */
}

.board-header {
  text-align: center;
  padding: 40px 20px 20px;
  animation: slideUp 0.5s ease;
}

.board-title {
  font-size: 36px;
  font-weight: 400;
  color: var(--text-primary);
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.board-description {
  font-size: 16px;
  color: var(--text-secondary);
}

.board-canvas {
  position: relative;
  width: calc(100% - 80px);
  height: calc(100vh - 380px);
  margin: 20px 40px;
  min-height: 400px;
  border: 2px dashed var(--border-color);
  border-radius: 12px;
  background: var(--bg-primary);
  transition: all 0.3s ease;
}

.board-canvas.drag-over {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.05);
}

.canvas-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(var(--border-color) 1px, transparent 1px),
    linear-gradient(90deg, var(--border-color) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  opacity: 0.1;
  border-radius: 10px;
}

.canvas-empty {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: var(--text-secondary);
  font-size: 18px;
  pointer-events: none;
  opacity: 0.6;
}

.screenshot-area {
  background: var(--bg-primary);
}

/* 响应式 */
@media (max-width: 1024px) {
  .board-header {
    padding: 30px 20px 15px;
  }

  .board-title {
    font-size: 28px;
  }

  .board-description {
    font-size: 14px;
  }

  .board-canvas {
    height: calc(100vh - 350px);
    margin: 15px 30px;
    width: calc(100% - 60px);
  }
}
</style>
