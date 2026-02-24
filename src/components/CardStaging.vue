<template>
  <div class="card-staging" :class="{ 'staging--collapsed': isCollapsed }">
    <div class="staging-header">
      <div class="header-left">
        <h3 class="staging-title">卡牌暂存区</h3>
        <span class="staging-count">({{ totalCards }})</span>
      </div>
      <div class="header-buttons">
        <button v-if="!isCollapsed" class="reset-btn" @click="handleReset" title="重置所有卡牌">
          重置
        </button>
        <button class="toggle-btn" @click="isCollapsed = !isCollapsed">
          {{ isCollapsed ? '显示' : '隐藏' }}
        </button>
      </div>
    </div>

    <div v-show="!isCollapsed" class="staging-content">
      <!-- 图卡区域 -->
      <div class="card-section">
        <h4 class="section-title">图卡 ({{ graphs.length }})</h4>
        <div class="card-list">
          <div
            v-for="graphId in graphs"
            :key="`graph-${graphId}`"
            class="staging-card"
            draggable="true"
            @dragstart="handleDragStart($event, 'graph', graphId)"
            @dragend="handleDragEnd"
            @mouseenter="showPreview('graph', graphId, $event)"
            @mouseleave="hidePreview"
          >
            <img :src="getGraphPath(graphId)" alt="图卡" />
          </div>
          <div v-if="graphs.length === 0" class="empty-placeholder">
            暂无图卡
          </div>
        </div>
      </div>

      <!-- 字卡区域 -->
      <div class="card-section">
        <h4 class="section-title">字卡 ({{ words.length }})</h4>
        <div class="card-list">
          <div
            v-for="wordId in words"
            :key="`word-${wordId}`"
            class="staging-card"
            draggable="true"
            @dragstart="handleDragStart($event, 'word', wordId)"
            @dragend="handleDragEnd"
            @mouseenter="showPreview('word', wordId, $event)"
            @mouseleave="hidePreview"
          >
            <img :src="getWordPath(wordId)" alt="字卡" />
          </div>
          <div v-if="words.length === 0" class="empty-placeholder">
            暂无字卡
          </div>
        </div>
      </div>
    </div>

    <div v-show="!isCollapsed" class="staging-hint">
      拖拽图卡或字卡到上方画布，在画布上通过拖拽来配对
    </div>

    <!-- 悬停放大预览 -->
    <div
      v-if="previewCard"
      class="card-preview"
      :style="previewStyle"
    >
      <img :src="previewCard.src" alt="预览" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getCardPath, CARD_DECKS } from '../config/cardPaths.js'

const props = defineProps({
  graphs: {
    type: Array,
    default: () => []
  },
  words: {
    type: Array,
    default: () => []
  },
  requiredCount: {
    type: Number,
    default: 1
  },
  deck: {
    type: Object,
    default: () => CARD_DECKS.OH_CARDS
  }
})

const emit = defineEmits(['drag-start-unpaired-card', 'reset-all-cards'])

// 获取graph卡的路径（映射到第一种类型）
function getGraphPath(id) {
  const typeKey = props.deck.types[0] || 'graph'
  return getCardPath(typeKey, id, props.deck)
}

// 获取word卡的路径（映射到第二种类型）
function getWordPath(id) {
  const typeKey = props.deck.types[1] || 'word'
  return getCardPath(typeKey, id, props.deck)
}

// 显隐状态
const isCollapsed = ref(false)

// 拖拽状态
const isDragging = ref(false)

// 悬停预览
const previewCard = ref(null)
const previewStyle = ref({})

// 总卡片数
const totalCards = computed(() => {
  return props.graphs.length + props.words.length
})

// 开始拖拽未配对卡牌
function handleDragStart(e, cardType, cardId) {
  isDragging.value = true
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('application/json', JSON.stringify({
    type: 'unpairedCard',
    cardType, // 'graph' or 'word'
    cardId
  }))
}

// 结束拖拽
function handleDragEnd() {
  isDragging.value = false
  previewCard.value = null  // 清除预览
}

// 显示单卡预览
function showPreview(type, cardId, event) {
  const rect = event.target.getBoundingClientRect()
  previewCard.value = {
    src: type === 'graph' ? getGraphPath(cardId) : getWordPath(cardId)
  }
  previewStyle.value = {
    left: `${rect.left + rect.width / 2}px`,
    bottom: `${window.innerHeight - rect.top + 20}px`,
    transform: 'translateX(-50%)'
  }
}

// 隐藏预览
function hidePreview() {
  previewCard.value = null
}

// 重置所有卡牌回到暂存区
function handleReset() {
  emit('reset-all-cards')
}
</script>

<style scoped>
.card-staging {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: var(--bg-secondary);
  border-top: 2px solid var(--border-color);
  padding: 20px 40px;
  z-index: 50;
  box-shadow: 0 -4px 12px var(--shadow-light);
  transition: all 0.3s ease;
}

.staging--collapsed {
  padding: 12px 40px;
}

.staging-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.staging--collapsed .staging-header {
  margin-bottom: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.staging-title {
  font-size: 18px;
  font-weight: 500;
  color: var(--text-primary);
}

.staging-count {
  font-size: 14px;
  color: var(--accent);
  font-weight: 500;
}

.reset-btn {
  padding: 6px 12px;
  font-size: 13px;
  background: var(--bg-primary);
  border: 1px solid #ff6b6b;
  border-radius: 4px;
  color: #ff6b6b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.reset-btn:hover {
  background: #fff5f5;
  color: #ff5252;
  border-color: #ff5252;
}

.header-buttons {
  display: flex;
  gap: 8px;
  align-items: center;
}

.toggle-btn {
  padding: 6px 12px;
  font-size: 13px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.toggle-btn:hover {
  color: var(--text-primary);
  border-color: var(--accent);
}

.staging-content {
  display: flex;
  flex-direction: row;  /* 改为横向 */
  gap: 16px;
}

.card-section {
  flex: 1;  /* 每个区域占据相等宽度 */
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;  /* 允许收缩 */
}

.section-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.card-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  min-height: 80px;
  padding: 12px;
  background: var(--bg-primary);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  align-items: flex-start;  /* 顶部对齐 */
}

.staging-card {
  position: relative;
  width: 90px;   
  height: 128px; 
  border-radius: 8px;
  overflow: hidden;
  cursor: grab;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px var(--shadow-light);
}

.staging-card:active {
  cursor: grabbing;
}

.staging-card:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 8px 16px var(--shadow-medium);
}

.staging-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.empty-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 80px;
  color: var(--text-secondary);
  font-size: 14px;
}

.staging-hint {
  text-align: center;
  color: var(--text-secondary);
  font-size: 12px;
  padding: 8px;
  margin-top: 8px;
}

.card-preview {
  position: fixed;
  width: 240px;
  height: 340px;
  z-index: 1000;
  pointer-events: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  animation: fadeIn 0.2s ease;
}

.card-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) scale(1);
  }
}

/* 响应式 */
@media (max-width: 1024px) {
  .card-staging {
    padding: 16px 24px;
  }

  .staging-content {
    flex-direction: column;  /* 小屏幕恢复垂直布局 */
  }

  .staging-card,
  .staging-pair {
    width: 80px;
    height: 113px;
  }

  .card-list {
    min-height: 80px;
  }

  .card-preview {
    width: 200px;
    height: 283px;
  }
}
</style>
