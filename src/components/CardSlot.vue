<template>
  <div
    class="card-slot"
    :class="{
      'card-slot--empty': !locked,
      'card-slot--filled': locked,
      'card-slot--drag-over': isDragOver
    }"
    :style="slotStyle"
    @click="handleClick"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <div v-if="!wordId && !graphId" class="slot-placeholder">
      <div class="placeholder-icon">+</div>
      <div class="placeholder-text">拖拽配对到此处</div>
      <div class="placeholder-label">{{ label }}</div>
    </div>

    <div v-else class="slot-content">
      <CardDisplay :wordId="wordId" :graphId="graphId" />
      <div class="slot-label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CardDisplay from './CardDisplay.vue'

const props = defineProps({
  index: {
    type: Number,
    required: true
  },
  wordId: {
    type: Number,
    default: null
  },
  graphId: {
    type: Number,
    default: null
  },
  locked: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: ''
  },
  position: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['click', 'drop-pair', 'drop-graph'])

// 拖拽状态
const isDragOver = ref(false)

// 计算槽位位置样式
const slotStyle = computed(() => ({
  left: `${props.position.x}%`,
  top: `${props.position.y}%`,
  transform: isDragOver.value ? 'translate(-50%, -50%) scale(1.08)' : 'translate(-50%, -50%)'
}))

function handleClick() {
  if (!props.locked) {
    emit('click', props.index)
  }
}

function handleDragOver(e) {
  // 空槽位可以接收配对卡牌
  if (props.locked) return
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  isDragOver.value = true
}

function handleDragLeave() {
  isDragOver.value = false
}

function handleDrop(e) {
  e.preventDefault()
  isDragOver.value = false

  try {
    const data = JSON.parse(e.dataTransfer.getData('application/json'))

    if (data.type === 'cardPair') {
      // 配对卡牌拖入空槽位
      if (!props.locked) {
        emit('drop-pair', {
          slotIndex: props.index,
          pairId: data.pairId,
          graphId: data.graphId,
          wordId: data.wordId
        })
      }
    }
  } catch (err) {
    console.error('拖拽数据解析失败:', err)
  }
}
</script>

<style scoped>
.card-slot {
  position: absolute;
  width: 300px;
  height: 425px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.card-slot--empty {
  border: 3px dashed var(--border-color);
  border-radius: 12px;
  background: var(--bg-secondary);
}

.card-slot--empty:hover {
  border-color: var(--accent);
  background: white;
  box-shadow: 0 8px 16px var(--shadow-light);
}

.card-slot--drag-over {
  border-color: var(--accent);
  border-style: solid;
  background: rgba(102, 102, 102, 0.1);
  box-shadow: 0 0 0 4px rgba(102, 102, 102, 0.2), 0 12px 24px var(--shadow-medium);
}

.card-slot--filled {
  border: none;
  cursor: default;
}

.slot-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
}

.placeholder-icon {
  font-size: 48px;
  margin-bottom: 12px;
  color: var(--border-color);
  transition: all 0.3s ease;
}

.card-slot--empty:hover .placeholder-icon,
.card-slot--drag-over .placeholder-icon {
  color: var(--accent);
  transform: scale(1.2);
}

.placeholder-text {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
}

.placeholder-label {
  font-size: 14px;
  color: var(--text-secondary);
}

.slot-content {
  width: 100%;
  height: 100%;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 24px var(--shadow-medium);
}

.slot-content--partial {
  border: 3px dashed var(--accent);
  background: rgba(102, 102, 102, 0.05);
}

.slot-hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(102, 102, 102, 0.9);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  pointer-events: none;
  z-index: 10;
}

.slot-label {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 14px;
  color: var(--text-secondary);
  white-space: nowrap;
  text-align: center;
}

/* 响应式 */
@media (max-width: 1024px) {
  .card-slot {
    width: 220px;
    height: 312px;
  }
}
</style>
