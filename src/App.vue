<template>
  <div id="app">
    <!-- 卡牌套装选择器 -->
    <DeckSelector
      v-if="appState === 'deckSelection'"
      @select="handleDeckSelect"
    />

    <!-- 牌阵桌面 -->
    <SpreadBoard
      v-if="appState === 'board'"
      :spread="currentSpread"
      :placedPairs="placedPairs"
      :stagingCards="stagingCards"
      :unpairedCardsOnBoard="unpairedCardsOnBoard"
      :usedCards="usedCards"
      :hasPairedCards="hasPairedCards"
      :deck="currentDeck"
      @back="handleBack"
      @reset="handleReset"
      @addToStaging="handleAddToStaging"
      @placeUnpairedCard="handlePlaceUnpairedCard"
      @removeUnpairedCard="handleRemoveUnpairedCard"
      @pairCardsOnBoard="handlePairCardsOnBoard"
      @pairStagingWithBoard="handlePairStagingWithBoard"
      @updatePlacedPairPosition="handleUpdatePlacedPairPosition"
      @removePlacedPair="handleRemovePlacedPair"
      @unpairAllIncludingPlaced="handleUnpairAllIncludingPlaced"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import DeckSelector from './components/DeckSelector.vue'
import SpreadBoard from './components/SpreadBoard.vue'
import { useSpread } from './composables/useSpread.js'
import { CARD_DECKS } from './config/cardPaths.js'

// 应用状态：'deckSelection' | 'board'
const appState = ref('deckSelection')
const selectedDeck = ref(null)

// 获取当前卡组的完整配置
const currentDeck = computed(() => {
  if (!selectedDeck.value) return CARD_DECKS.OH_CARDS
  return CARD_DECKS[selectedDeck.value.id.toUpperCase().replace(/-/g, '_')] || CARD_DECKS.OH_CARDS
})

// 牌阵管理
const {
  currentSpread,
  placedPairs,
  stagingCards,
  unpairedCardsOnBoard,
  usedCards,
  hasPairedCards,
  setSpread,
  addToStaging,
  placeUnpairedCard,
  removeUnpairedCard,
  pairCardsOnBoard,
  pairStagingWithBoard,
  updatePlacedPairPosition,
  removePlacedPair,
  unpairAllIncludingPlaced,
  resetSpread,
  clearSpread,
  createDynamicSpread
} = useSpread()

// 选择卡牌套装 - 直接进入画板（跳过对数选择）
function handleDeckSelect(deck) {
  selectedDeck.value = deck
  // 创建默认牌阵，会在DrawModal中根据选择的卡牌数量动态调整
  const defaultSpread = createDynamicSpread(1, deck.name)
  setSpread(defaultSpread)
  appState.value = 'board'
}

// 添加卡牌到暂存区
function handleAddToStaging(graphs, words) {
  addToStaging(graphs, words)
}

// 放置未配对卡牌到画布
function handlePlaceUnpairedCard({ cardId, cardType, x, y, size }) {
  placeUnpairedCard(cardId, cardType, x, y, size)
}

// 移除未配对卡牌
function handleRemoveUnpairedCard({ cardId, cardType, originalCardId }) {
  removeUnpairedCard(cardId)
}

// 在画布上配对两张卡牌
function handlePairCardsOnBoard({ card1Id, card2Id }) {
  pairCardsOnBoard(card1Id, card2Id)
}

// 暂存区卡牌配对板上卡牌
function handlePairStagingWithBoard({ stagingCardId, stagingCardType, boardCardId, boardCardType }) {
  pairStagingWithBoard(stagingCardId, stagingCardType, boardCardId, boardCardType)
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
