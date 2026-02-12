<template>
  <div id="app">
    <!-- 牌阵选择器 -->
    <SpreadSelector
      v-if="appState === 'selector'"
      @select="handleSpreadSelect"
    />

    <!-- 牌阵桌面 -->
    <SpreadBoard
      v-if="appState === 'board'"
      :spread="currentSpread"
      :slots="slots"
      :stagingCards="stagingCards"
      :cardPairs="cardPairs"
      :usedCards="usedCards"
      :hasPairedCards="hasPairedCards"
      @back="handleBack"
      @reset="handleReset"
      @addToStaging="handleAddToStaging"
      @createPair="handleCreatePair"
      @placePairToSlot="handlePlacePairToSlot"
      @unpairAllIncludingSlots="handleUnpairAllIncludingSlots"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SpreadSelector from './components/SpreadSelector.vue'
import SpreadBoard from './components/SpreadBoard.vue'
import { useSpread } from './composables/useSpread.js'

// 应用状态：'selector' | 'board'
const appState = ref('selector')

// 牌阵管理
const {
  currentSpread,
  slots,
  stagingCards,
  cardPairs,
  usedCards,
  hasPairedCards,
  setSpread,
  addToStaging,
  createPair,
  removePair,
  unpairAll,
  unpairAllIncludingSlots,
  placePairToSlot,
  placeWordToSlot,
  placeGraphToSlot,
  resetSpread,
  clearSpread
} = useSpread()

// 选择牌阵
function handleSpreadSelect(spread) {
  setSpread(spread)
  appState.value = 'board'
}

// 添加卡牌到暂存区
function handleAddToStaging(graphs, words) {
  addToStaging(graphs, words)
}

// 创建配对
function handleCreatePair(graphId, wordId) {
  createPair(graphId, wordId)
}

// 放置配对到槽位
function handlePlacePairToSlot(slotIndex, pairId) {
  placePairToSlot(slotIndex, pairId)
}

// 取消所有配对（包括槽位中的）
function handleUnpairAllIncludingSlots() {
  unpairAllIncludingSlots()
}

// 返回选择器
function handleBack() {
  clearSpread()
  appState.value = 'selector'
}

// 重置牌阵
function handleReset() {
  resetSpread()
}
</script>

<style>
/* 全局样式已在 style.css 中定义 */
</style>
