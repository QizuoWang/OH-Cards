<template>
  <div class="spread-board" ref="boardRef">
    <div class="board-header">
      <h2 class="board-title">{{ spread.name }}</h2>
      <p class="board-description">{{ spread.description }}</p>
    </div>

    <div class="board-content screenshot-area">
      <CardSlot
        v-for="slot in slots"
        :key="slot.index"
        :index="slot.index"
        :wordId="slot.wordId"
        :graphId="slot.graphId"
        :locked="slot.locked"
        :label="slot.position.label"
        :position="slot.position"
        @drop-pair="handleDropPair"
        @drop-graph="handleDropGraph"
      />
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
import CardSlot from './CardSlot.vue'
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
  slots: {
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
  'placePairToSlot',
  'unpairAllIncludingSlots'
])

// 截图功能
const { captureElement } = useScreenshot()

// 模态窗口状态
const showDrawModal = ref(false)
const showBrowser = ref(false)

// 桌面引用（用于截图）
const boardRef = ref(null)

// 进入牌阵时自动弹出抽牌窗口
onMounted(() => {
  // 如果暂存区没有卡牌，自动打开抽牌窗口
  if (props.stagingCards.graphs.length === 0 && props.stagingCards.words.length === 0) {
    showDrawModal.value = true
  }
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

// 放置配对到槽位
function handleDropPair({ slotIndex, pairId }) {
  emit('placePairToSlot', slotIndex, pairId)
}

// 放置图卡到槽位（保留兼容性，但不再使用）
function handleDropGraph({ slotIndex, graphId }) {
  console.log('handleDropGraph called but not used in new flow')
}

// 取消所有配对
function handleUnpairAll() {
  emit('unpairAllIncludingSlots')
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

.board-content {
  position: relative;
  width: 100%;
  height: calc(100vh - 380px);
  padding: 40px;
  min-height: 400px;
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

  .board-content {
    height: calc(100vh - 350px);
    padding: 30px;
  }
}
</style>
