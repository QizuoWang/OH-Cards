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
      @back="handleBack"
      @reset="handleReset"
      @updateSlot="handleUpdateSlot"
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
  setSpread,
  updateSlot,
  resetSpread,
  clearSpread
} = useSpread()

// 选择牌阵
function handleSpreadSelect(spread) {
  setSpread(spread)
  appState.value = 'board'
}

// 更新槽位
function handleUpdateSlot(index, wordId, graphId) {
  updateSlot(index, wordId, graphId)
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
