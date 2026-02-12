<template>
  <div
    class="placed-pair"
    :style="pairStyle"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
  >
    <CardDisplay :wordId="pair.wordId" :graphId="pair.graphId" class="pair-display" />
    <button class="remove-btn" @click.stop="$emit('remove', pair.id)" title="拆分配对">
      ×
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import CardDisplay from './CardDisplay.vue'

const props = defineProps({
  pair: {
    type: Object,
    required: true,
    validator: (obj) => obj.id && obj.x !== undefined && obj.y !== undefined
  },
  maxPairs: {
    type: Number,
    default: 4
  }
})

const emit = defineEmits(['update-position', 'remove'])

const isDragging = ref(false)
const startX = ref(0)
const startY = ref(0)
const offsetX = ref(0)
const offsetY = ref(0)

// 计算动态尺寸
const computedSize = computed(() => {
  // 基础宽度 400px，超过4对时开始缩小
  const baseWidth = 400
  const minWidth = 180
  // 每增加一对，减少 20px
  const width = Math.max(minWidth, baseWidth - Math.max(0, props.maxPairs - 4) * 20)
  // 保持宽高比 400:575 ≈ 0.696
  const height = width * 1.4375
  return { width, height }
})

const pairStyle = computed(() => ({
  left: `${props.pair.x}%`,
  top: `${props.pair.y}%`,
  opacity: isDragging.value ? 0.7 : 1,
  width: `${computedSize.value.width}px`,
  height: `${computedSize.value.height}px`
}))

function handleDragStart(e) {
  if (e.target.classList.contains('remove-btn')) return
  
  isDragging.value = true
  startX.value = e.clientX
  startY.value = e.clientY
  offsetX.value = props.pair.x
  offsetY.value = props.pair.y

  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('application/json', JSON.stringify({
    type: 'placedPair',
    pairId: props.pair.id
  }))
}

function handleDragEnd(e) {
  isDragging.value = false
  
  // Calculate new position based on where it was dropped
  const deltaX = e.clientX - startX.value
  const deltaY = e.clientY - startY.value
  
  if (deltaX !== 0 || deltaY !== 0) {
    // Get the container element to calculate percentage
    const boardContent = e.target.closest('.board-canvas')
    if (boardContent) {
      const rect = boardContent.getBoundingClientRect()
      const newX = ((offsetX.value * rect.width / 100 + deltaX) / rect.width) * 100
      const newY = ((offsetY.value * rect.height / 100 + deltaY) / rect.height) * 100
      
      // Clamp to bounds
      const clampedX = Math.max(0, Math.min(100, newX))
      const clampedY = Math.max(0, Math.min(100, newY))
      
      emit('update-position', {
        pairId: props.pair.id,
        x: clampedX,
        y: clampedY
      })
    }
  }
}
</script>

<style scoped>
.placed-pair {
  position: absolute;
  cursor: grab;
  transition: opacity 0.2s ease;
  transform: translate(-50%, -50%);
  border-radius: 8px;
}

.placed-pair:active {
  cursor: grabbing;
}

.pair-display {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 12px var(--shadow-light);
}

.placed-pair:hover {
  box-shadow: 0 8px 20px var(--shadow-medium);
}

.remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent);
  color: white;
  border: 2px solid white;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  opacity: 0;
}

.placed-pair:hover .remove-btn {
  opacity: 1;
}

.remove-btn:hover {
  background: #ff4444;
  transform: scale(1.1);
}
</style>
