<template>
  <div
    class="placed-pair"
    :style="pairStyle"
    draggable="true"
    @dragstart="handleDragStart"
    @dragend="handleDragEnd"
    @dragover="handleDragOver"
    @drop="handleDropOnCard"
  >
    <CardDisplay 
      :wordId="pair.wordId" 
      :graphId="pair.graphId" 
      :deck="deck"
      class="pair-display" 
    />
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
  },
  isUnpaired: {
    type: Boolean,
    default: false
  },
  deck: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update-position', 'remove', 'pair-with', 'pair-staging-with-board'])

const isDragging = ref(false)
const startX = ref(0)
const startY = ref(0)
const offsetX = ref(0)
const offsetY = ref(0)
const dragOverTarget = ref(null)

// 计算动态尺寸
const computedSize = computed(() => {
  // 如果是未配对的单卡，使用字卡尺寸（与配对容器相同大小）
  // 这样图卡单独放置时与字卡大小一致
  if (props.isUnpaired) {
    // 使用存储的size（字卡尺寸），如果没有则计算字卡尺寸作为后备
    const baseWidth = props.pair.size || 300
    const minWidth = 180
    const width = props.pair.size || Math.max(minWidth, 300 - Math.max(0, props.maxPairs - 4) * 80)
    const height = width * 1.4375 // 保持宽高比 400:575 ≈ 0.696
    return { width, height }
  }
  
  // 配对卡牌：基础宽度 300px，超过4对时开始缩小（保持当前行为）
  const baseWidth = 300
  const minWidth = 180
  // 每增加一对，减少 80px
  const width = Math.max(minWidth, baseWidth - Math.max(0, props.maxPairs - 4) * 80)
  // 保持宽高比 400:575 ≈ 0.696
  const height = width * 1.4375
  return { width, height }
})

const pairStyle = computed(() => ({
  left: `${props.pair.x}%`,
  top: `${props.pair.y}%`,
  opacity: isDragging.value ? 0.7 : 1,
  width: `${computedSize.value.width}px`,
  height: `${computedSize.value.height}px`,
  borderColor: dragOverTarget.value ? 'var(--accent)' : 'transparent'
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
    type: props.isUnpaired ? 'unpairedCardOnBoard' : 'placedPair',
    pairId: props.pair.id,
    cardId: props.pair.cardId,
    cardType: props.pair.cardType
  }))
}

function handleDragEnd(e) {
  isDragging.value = false
  
  // Check dragOverTarget BEFORE clearing it
  // If dragOverTarget is null or equals this card's ID, it's a position drag
  // If it's a different card's ID, it's a pairing operation (handled by drop handler)
  const wasPositionDrag = dragOverTarget.value === null || dragOverTarget.value === props.pair.id
  
  if (wasPositionDrag) {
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
        
        emit('update-position', {
          pairId: props.pair.id,
          x: newX,
          y: newY
        })
      }
    }
  }
  
  dragOverTarget.value = null
}

function handleDragOver(e) {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
  dragOverTarget.value = props.pair.id
}

function handleDropOnCard(e) {
  e.preventDefault()
  e.stopPropagation()
  dragOverTarget.value = null

  try {
    const data = JSON.parse(e.dataTransfer.getData('application/json'))
    
    // 情况1：板上未配对卡片拖到另一张未配对卡片
    if ((data.type === 'unpairedCardOnBoard' || data.cardId) && props.isUnpaired && data.pairId !== props.pair.id) {
      emit('pair-with', {
        sourceId: data.pairId,
        targetId: props.pair.id
      })
    }
    
    // 情况2：暂存区卡片拖到板上的未配对卡片
    if (data.type === 'unpairedCard' && props.isUnpaired && data.cardId) {
      // 检查是否可以配对（一个是图卡，一个是字卡）
      const draggedCardType = data.cardType // 'graph' or 'word'
      const targetCardType = props.pair.cardType // 'graph' or 'word'
      
      if (draggedCardType !== targetCardType) {
        // 可以配对
        emit('pair-staging-with-board', {
          stagingCardId: data.cardId,
          stagingCardType: data.cardType,
          boardCardId: props.pair.id,
          boardCardType: props.pair.cardType
        })
      }
    }
  } catch (err) {
    // Not a valid pairing operation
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
  border: 3px solid transparent;
  transition: all 0.2s ease;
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
