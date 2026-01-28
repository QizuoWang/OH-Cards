<template>
  <div class="card-staging" :class="{ 'staging--collapsed': isCollapsed }">
    <div class="staging-header">
      <div class="header-left">
        <h3 class="staging-title">卡牌暂存区</h3>
        <span class="staging-count">({{ totalCards }}/{{ requiredCount * 2 }})</span>
      </div>
      <button class="toggle-btn" @click="isCollapsed = !isCollapsed">
        {{ isCollapsed ? '显示' : '隐藏' }}
      </button>
    </div>

    <div v-show="!isCollapsed" class="staging-content">
      <!-- 图卡区域 -->
      <div class="card-section">
        <h4 class="section-title">图卡 ({{ graphs.length }}/{{ requiredCount }})</h4>
        <div class="card-list">
          <div
            v-for="graphId in graphs"
            :key="`graph-${graphId}`"
            class="staging-card"
            :class="{ 'card--selected': selectedGraph === graphId }"
            @click="selectGraph(graphId)"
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
        <h4 class="section-title">字卡 ({{ words.length }}/{{ requiredCount }})</h4>
        <div class="card-list">
          <div
            v-for="wordId in words"
            :key="`word-${wordId}`"
            class="staging-card"
            :class="{ 'card--selected': selectedWord === wordId }"
            @click="selectWord(wordId)"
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

      <!-- 配对区域 -->
      <div class="card-section">
        <div class="section-header">
          <h4 class="section-title">已配对 ({{ pairs.length }}/{{ requiredCount }})</h4>
          <button
            v-if="pairs.length > 0"
            class="unpair-btn"
            @click="$emit('unpair-all')"
            title="取消所有配对"
          >
            取消配对
          </button>
        </div>
        <div class="card-list">
          <div
            v-for="pair in pairs"
            :key="pair.id"
            class="staging-pair"
            draggable="true"
            @dragstart="handleDragStart($event, pair)"
            @dragend="handleDragEnd"
            @mouseenter="showPairPreview(pair, $event)"
            @mouseleave="hidePreview"
          >
            <CardDisplay :wordId="pair.wordId" :graphId="pair.graphId" />
          </div>
          <div v-if="pairs.length === 0" class="empty-placeholder">
            点击图卡和字卡进行配对
          </div>
        </div>
      </div>
    </div>

    <div v-show="!isCollapsed" class="staging-hint">
      点击图卡或字卡高亮后，再点击另一种卡创建配对；拖拽配对到上方槽位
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
import CardDisplay from './CardDisplay.vue'

const props = defineProps({
  graphs: {
    type: Array,
    default: () => []
  },
  words: {
    type: Array,
    default: () => []
  },
  pairs: {
    type: Array,
    default: () => []
  },
  requiredCount: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['create-pair', 'unpair-all'])

// 显隐状态
const isCollapsed = ref(false)

// 选中的图卡和字卡
const selectedGraph = ref(null)
const selectedWord = ref(null)

// 拖拽状态
const isDragging = ref(false)

// 悬停预览
const previewCard = ref(null)
const previewStyle = ref({})

// 总卡片数
const totalCards = computed(() => {
  return props.graphs.length + props.words.length + props.pairs.length * 2
})

// 选择图卡
function selectGraph(graphId) {
  if (selectedWord.value) {
    // 如果已选字卡，创建配对
    emit('create-pair', {
      graphId,
      wordId: selectedWord.value
    })
    selectedWord.value = null
    previewCard.value = null  // 清除预览
  } else {
    // 否则高亮图卡
    selectedGraph.value = graphId
    selectedWord.value = null
  }
}

// 选择字卡（创建配对）
function selectWord(wordId) {
  if (selectedGraph.value) {
    // 如果已选图卡，创建配对
    emit('create-pair', {
      graphId: selectedGraph.value,
      wordId
    })
    selectedGraph.value = null
    previewCard.value = null  // 清除预览
  } else {
    // 否则高亮字卡
    selectedWord.value = wordId
    selectedGraph.value = null
  }
}

// 开始拖拽配对
function handleDragStart(e, pair) {
  isDragging.value = true
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('application/json', JSON.stringify({
    type: 'cardPair',
    pairId: pair.id,
    graphId: pair.graphId,
    wordId: pair.wordId
  }))
}

// 结束拖拽
function handleDragEnd() {
  isDragging.value = false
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

// 显示配对预览
function showPairPreview(pair, event) {
  // 配对预览暂时不实现，因为需要显示两张卡
  // 可以后续优化
}

// 隐藏预览
function hidePreview() {
  previewCard.value = null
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

.toggle-btn {
  padding: 6px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  font-size: 14px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.3s ease;
}

.toggle-btn:hover {
  background: var(--accent);
  color: white;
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

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.section-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
}

.unpair-btn {
  padding: 4px 12px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 15px;
  font-size: 12px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.unpair-btn:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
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
  width: 90px;   /* 缩小：120 → 90 */
  height: 128px; /* 缩小：170 → 128 */
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px var(--shadow-light);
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

.card--selected {
  border: 3px solid var(--accent);
  box-shadow: 0 0 0 4px rgba(102, 102, 102, 0.2), 0 8px 16px var(--shadow-medium);
}

.staging-pair {
  position: relative;
  width: 90px;   /* 缩小：120 → 90 */
  height: 128px; /* 缩小：170 → 128 */
  border-radius: 8px;
  overflow: hidden;
  cursor: grab;
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px var(--shadow-light);
}

.staging-pair:active {
  cursor: grabbing;
}

.staging-pair:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 8px 16px var(--shadow-medium);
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
