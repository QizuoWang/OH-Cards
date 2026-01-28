<template>
  <div class="spread-board" ref="boardRef">
    <div class="board-header">
      <h2 class="board-title">{{ spread.name }}</h2>
      <p class="board-description">{{ spread.description }}</p>
    </div>

    <div class="board-content">
      <CardSlot
        v-for="slot in slots"
        :key="slot.index"
        :index="slot.index"
        :wordId="slot.wordId"
        :graphId="slot.graphId"
        :locked="slot.locked"
        :label="slot.position.label"
        :position="slot.position"
        @click="handleSlotClick"
      />
    </div>

    <ActionBar
      @back="handleBack"
      @reset="handleReset"
      @save="handleSave"
    />

    <DrawModal
      :visible="showDrawModal"
      :slotIndex="currentDrawingSlot"
      :usedCards="getUsedCards()"
      @complete="handleDrawComplete"
      @close="handleDrawClose"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import CardSlot from './CardSlot.vue'
import ActionBar from './ActionBar.vue'
import DrawModal from './DrawModal.vue'
import { useCardDeck } from '../composables/useCardDeck.js'
import { useScreenshot } from '../composables/useScreenshot.js'

const props = defineProps({
  spread: {
    type: Object,
    required: true
  },
  slots: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['back', 'reset', 'updateSlot'])

// 卡牌堆管理
const { drawWord, drawGraph, resetDeck } = useCardDeck()

// 截图功能
const { captureElement } = useScreenshot()

// 抽牌模态窗口状态
const showDrawModal = ref(false)
const currentDrawingSlot = ref(null)

// 桌面引用（用于截图）
const boardRef = ref(null)

// 点击槽位
function handleSlotClick(slotIndex) {
  if (props.slots[slotIndex].locked) return

  currentDrawingSlot.value = slotIndex
  showDrawModal.value = true
}

// 获取已使用的卡牌
function getUsedCards() {
  const usedWords = new Set()
  const usedGraphs = new Set()
  
  props.slots.forEach(slot => {
    if (slot.locked) {
      if (slot.wordId) usedWords.add(slot.wordId)
      if (slot.graphId) usedGraphs.add(slot.graphId)
    }
  })
  
  return {
    words: usedWords,
    graphs: usedGraphs
  }
}

// 抽牌完成
function handleDrawComplete({ wordId, graphId }) {
  emit('updateSlot', currentDrawingSlot.value, wordId, graphId)
  showDrawModal.value = false
  currentDrawingSlot.value = null
}

// 关闭抽牌窗口
function handleDrawClose() {
  showDrawModal.value = false
  currentDrawingSlot.value = null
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
    resetDeck()
    emit('reset')
  }
}

// 保存图片
async function handleSave() {
  const success = await captureElement(boardRef, `${props.spread.name}_牌阵`)
  if (success) {
    // 可以添加成功提示
    console.log('保存成功')
  } else {
    alert('保存失败，请重试')
  }
}
</script>

<style scoped>
.spread-board {
  width: 100%;
  height: 100vh;
  background: var(--bg-primary);
  position: relative;
  overflow: hidden;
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
  height: calc(100vh - 200px);
  padding: 40px;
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
    height: calc(100vh - 180px);
    padding: 30px;
  }
}
</style>
