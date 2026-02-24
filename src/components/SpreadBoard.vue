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
      
      <!-- 未配对卡牌 -->
      <PlacedPair
        v-for="card in unpairedCardsOnBoard"
        :key="card.id"
        :pair="formatUnpairedCard(card)"
        :maxPairs="spread.pairCount || spread.slots"
        :isUnpaired="true"
        :deck="deck"
        @update-position="handleUpdatePairPosition"
        @remove="handleRemoveUnpairedCard"
        @pair-with="handlePairCards"
        @pair-staging-with-board="handlePairStagingWithBoard"
      />
      
      <!-- 已配对卡牌 -->
      <PlacedPair
        v-for="pair in placedPairs"
        :key="pair.id"
        :pair="pair"
        :maxPairs="spread.pairCount || spread.slots"
        :deck="deck"
        @update-position="handleUpdatePairPosition"
        @remove="handleRemovePlacedPair"
      />

      <!-- 空状态消息 -->
      <div v-if="placedPairs.length === 0 && unpairedCardsOnBoard.length === 0" class="canvas-empty">
        <p>从下方暂存区拖拽卡牌到此处，然后配对</p>
      </div>
    </div>

    <!-- 卡牌暂存区 -->
    <CardStaging
      :graphs="stagingCards.graphs"
      :words="stagingCards.words"
      :deck="deck"
      @drag-start-unpaired-card="handleDragStartUnpairedCard"
      @reset-all-cards="handleResetAllCards"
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
      :deck="deck"
      :usedCards="usedCards"
      @complete="handleDrawComplete"
      @cancel="handleDrawCancel"
      @close="showDrawModal = false"
    />

    <!-- 卡片浏览器 -->
    <CardBrowser
      :visible="showBrowser"
      :deck="deck"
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
  unpairedCardsOnBoard: {
    type: Array,
    default: () => []
  },
  usedCards: {
    type: Object,
    required: true
  },
  hasPairedCards: {
    type: Boolean,
    required: true
  },
  deck: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([
  'back',
  'reset',
  'addToStaging',
  'placeUnpairedCard',
  'removeUnpairedCard',
  'pairCardsOnBoard',
  'pairStagingWithBoard',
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
  const hasCards = Object.keys(props.stagingCards).some(
    key => Array.isArray(props.stagingCards[key]) && props.stagingCards[key].length > 0
  )
  
  if (!hasCards) {
    showDrawModal.value = true
  }
  boardCanvasRef.value = boardRef.value?.querySelector('.board-canvas')
})

// 格式化未配对卡牌为PlacedPair格式
function formatUnpairedCard(card) {
  return {
    id: card.id,
    cardId: card.cardId,
    cardType: card.cardType,
    wordId: card.cardType === 'word' ? card.cardId : undefined,
    graphId: card.cardType === 'graph' ? card.cardId : undefined,
    x: card.x,
    y: card.y,
    size: card.size // Pass size for unpaired cards
  }
}

// 抽牌完成 - 第一和第二种卡牌都放入暂存区（映射为graphs/words以保证兼容）
function handleDrawComplete(result) {
  // 获取卡组的两种类型
  const [type1Key, type2Key] = props.deck.types
  
  // 从result中提取对应类型的卡牌
  const type1Cards = result[type1Key] || []
  const type2Cards = result[type2Key] || []
  
  // 为了保证与现有系统兼容，将第一种类型映射为graphs，第二种映射为words
  // 这样CardStaging、useSpread等都可以继续使用graphs/words而无需修改
  const graphs = type1Cards
  const words = type2Cards
  
  // 更新spread的pairCount基于实际选择的卡牌数
  const cardCount = Math.max(graphs.length, words.length) || 1
  props.spread.pairCount = cardCount
  props.spread.slots = cardCount
  
  emit('addToStaging', graphs, words)
  showDrawModal.value = false
}

// 抽牌取消 - 如果暂存区为空，返回主界面
function handleDrawCancel() {
  const hasCards = Object.keys(props.stagingCards).some(
    key => Array.isArray(props.stagingCards[key]) && props.stagingCards[key].length > 0
  )
  
  if (!hasCards) {
    emit('back')
  } else {
    showDrawModal.value = false
  }
}

// 处理拖拽悬停
function handleDragOver(e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  e.currentTarget.classList.add('drag-over')
}

// 处理放置卡牌到画布
function handleDrop(e) {
  e.preventDefault()
  e.currentTarget.classList.remove('drag-over')

  try {
    const data = JSON.parse(e.dataTransfer.getData('application/json'))
    
    if (data.type === 'unpairedCard') {
      const canvas = e.currentTarget
      const rect = canvas.getBoundingClientRect()
      
      // 计算相对于canvas的位置（百分比）
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      
      // 确保在边界内
      const clampedX = Math.max(0, Math.min(100, x))
      const clampedY = Math.max(0, Math.min(100, y))
      
      // 计算卡牌大小（基于总对数）
      const pairCount = props.spread.pairCount || props.spread.slots
      const size = Math.max(180, 300 - Math.max(0, pairCount - 4) * 80)
      
      // 放置单个卡牌
      emit('placeUnpairedCard', {
        cardId: data.cardId,
        cardType: data.cardType,
        x: clampedX,
        y: clampedY,
        size: size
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
function handleRemovePlacedPair(itemId) {
  // Check if it's an unpaired card or a paired card
  if (props.unpairedCardsOnBoard.find(c => c.id === itemId)) {
    // It's an unpaired card
    handleRemoveUnpairedCard(itemId)
  } else {
    // It's a paired card
    emit('removePlacedPair', itemId)
  }
}

// 移除未配对的卡牌（拆分回暂存区）
function handleRemoveUnpairedCard(cardId) {
  // This would need to be implemented in useSpread
  // For now, we'll just remove the card from the board
  const index = props.unpairedCardsOnBoard.findIndex(c => c.id === cardId)
  if (index > -1) {
    const card = props.unpairedCardsOnBoard[index]
    // Emit to parent to handle the removal
    emit('removeUnpairedCard', { cardId, cardType: card.cardType, originalCardId: card.cardId })
  }
}

// 配对两张未配对的卡牌
function handlePairCards({ sourceId, targetId }) {
  emit('pairCardsOnBoard', {
    card1Id: sourceId,
    card2Id: targetId
  })
}

// 暂存区卡牌拖到板上卡牌进行配对
function handlePairStagingWithBoard({ stagingCardId, stagingCardType, boardCardId, boardCardType }) {
  emit('pairStagingWithBoard', {
    stagingCardId,
    stagingCardType,
    boardCardId,
    boardCardType
  })
}

// 重置所有卡牌回到暂存区
function handleResetAllCards() {
  if (confirm('确定要将所有卡牌重置回暂存区吗？')) {
    emit('unpairAllIncludingPlaced')
  }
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
  height: calc(100vh - 280px);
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
