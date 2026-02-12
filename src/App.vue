<template>
  <div id="app">
    <!-- 卡牌套装选择器 -->
    <DeckSelector
      v-if="appState === 'deckSelection'"
      @select="handleDeckSelect"
    />

    <!-- 卡牌对数选择器 -->
    <PairCountSelector
      v-if="appState === 'pairSelection'"
      :selectedDeck="selectedDeck"
      @back="handleBackToDeckSelection"
      @select="handlePairCountSelect"
    />

    <!-- 牌阵桌面 -->
    <SpreadBoard
      v-if="appState === 'board'"
      :spread="currentSpread"
      :placedPairs="placedPairs"
      :stagingCards="stagingCards"
      :cardPairs="cardPairs"
      :usedCards="usedCards"
      :hasPairedCards="hasPairedCards"
      @back="handleBack"
      @reset="handleReset"
      @addToStaging="handleAddToStaging"
      @createPair="handleCreatePair"
      @placePairOnCanvas="handlePlacePairOnCanvas"
      @updatePlacedPairPosition="handleUpdatePlacedPairPosition"
      @removePlacedPair="handleRemovePlacedPair"
      @unpairAllIncludingPlaced="handleUnpairAllIncludingPlaced"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import DeckSelector from './components/DeckSelector.vue'
import PairCountSelector from './components/PairCountSelector.vue'
import SpreadBoard from './components/SpreadBoard.vue'
import { useSpread } from './composables/useSpread.js'

// 应用状态：'deckSelection' | 'pairSelection' | 'board'
const appState = ref('deckSelection')
const selectedDeck = ref(null)
const selectedPairCount = ref(null)

// 牌阵管理
const {
  currentSpread,
  placedPairs,
  stagingCards,
  cardPairs,
  usedCards,
  hasPairedCards,
  setSpread,
  addToStaging,
  createPair,
  placePairOnCanvas,
  updatePlacedPairPosition,
  removePlacedPair,
  unpairAll,
  unpairAllIncludingPlaced,
  resetSpread,
  clearSpread,
  createDynamicSpread
} = useSpread()

// 选择卡牌套装
function handleDeckSelect(deck) {
  selectedDeck.value = deck
  appState.value = 'pairSelection'
}

// 返回卡牌套装选择
function handleBackToDeckSelection() {
  selectedDeck.value = null
  appState.value = 'deckSelection'
}

// 选择卡牌对数
function handlePairCountSelect(pairCount) {
  selectedPairCount.value = pairCount
  // 创建动态牌阵
  const dynamicSpread = createDynamicSpread(pairCount, selectedDeck.value.name)
  setSpread(dynamicSpread)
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

// 放置配对到画布
function handlePlacePairOnCanvas({ pairId, x, y }) {
  placePairOnCanvas(pairId, x, y)
}

// 更新已放置配对的位置
function handleUpdatePlacedPairPosition({ pairId, x, y }) {
  updatePlacedPairPosition(pairId, x, y)
}

// 移除已放置的配对
function handleRemovePlacedPair(pairId) {
  removePlacedPair(pairId)
}

// 取消所有配对（包括已放置）
function handleUnpairAllIncludingPlaced() {
  unpairAllIncludingPlaced()
}

// 返回选择器
function handleBack() {
  clearSpread()
  selectedDeck.value = null
  selectedPairCount.value = null
  appState.value = 'deckSelection'
}

// 重置牌阵
function handleReset() {
  resetSpread()
}
</script>

<style>
/* 全局样式已在 style.css 中定义 */
</style>
