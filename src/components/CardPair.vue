<template>
  <div
    class="card-pair"
    :class="{ 'card-pair--dragging': isDragging }"
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <div class="pair-content">
      <img :src="getWordPath(pair.wordId)" class="word-card" alt="字卡" />
      <img :src="getGraphPath(pair.graphId)" class="graph-card" alt="图卡" />
    </div>
    <button class="remove-btn" @click.stop="$emit('remove', pair.id)" title="拆分配对">
      ×
    </button>
    <div class="drag-hint">拖拽到槽位</div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getCardPath, CARD_DECKS } from '../config/cardPaths.js'

const props = defineProps({
  pair: {
    type: Object,
    required: true
  },
  index: {
    type: Number,
    default: 0
  },
  deck: {
    type: Object,
    default: () => CARD_DECKS.OH_CARDS
  }
})

const emit = defineEmits(['remove'])

const isDragging = ref(false)

// 获取word卡的路径（映射到第二种类型）
function getWordPath(id) {
  const typeKey = props.deck.types[1] || 'word'
  return getCardPath(typeKey, id, props.deck)
}

// 获取graph卡的路径（映射到第一种类型）
function getGraphPath(id) {
  const typeKey = props.deck.types[0] || 'graph'
  return getCardPath(typeKey, id, props.deck)
}

function handleDragStart(e) {
  isDragging.value = true
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('application/json', JSON.stringify({
    type: 'cardPair',
    pairId: props.pair.id,
    graphId: props.pair.graphId,
    wordId: props.pair.wordId
  }))
}

function handleDragEnd() {
  isDragging.value = false
}
</script>

<style scoped>
.card-pair {
  position: relative;
  width: 90px;
  height: 130px;
  border-radius: 8px;
  overflow: visible;
  cursor: grab;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px var(--shadow-light);
}

.card-pair:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px var(--shadow-medium);
}

.card-pair:active {
  cursor: grabbing;
}

.card-pair--dragging {
  opacity: 0.5;
  transform: scale(0.95);
}

.pair-content {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: white;
}

.word-card {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.graph-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 55%;
  height: 55%;
  object-fit: cover;
  border-radius: 4px;
}

.remove-btn {
  position: absolute;
  top: -10px;
  right: -10px;
  width: 24px;
  height: 24px;
  background: #ff4757;
  color: white;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s ease;
  z-index: 10;
}

.card-pair:hover .remove-btn {
  opacity: 1;
}

.remove-btn:hover {
  background: #ff6b81;
  transform: scale(1.1);
}

.drag-hint {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: var(--text-secondary);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card-pair:hover .drag-hint {
  opacity: 1;
}
</style>
