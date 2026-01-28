<template>
  <div
    class="card-slot"
    :class="{
      'card-slot--empty': !locked,
      'card-slot--filled': locked
    }"
    :style="slotStyle"
    @click="handleClick"
  >
    <div v-if="!locked" class="slot-placeholder">
      <div class="placeholder-icon">+</div>
      <div class="placeholder-text">点击抽牌</div>
      <div class="placeholder-label">{{ label }}</div>
    </div>

    <div v-else class="slot-content">
      <CardDisplay :wordId="wordId" :graphId="graphId" />
      <div class="slot-label">{{ label }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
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

const emit = defineEmits(['click'])

// 计算槽位位置样式
const slotStyle = computed(() => ({
  left: `${props.position.x}%`,
  top: `${props.position.y}%`,
  transform: 'translate(-50%, -50%)'
}))

function handleClick() {
  if (!props.locked) {
    emit('click', props.index)
  }
}
</script>

<style scoped>
.card-slot {
  position: absolute;
  width: 240px;
  height: 340px;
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
  transform: translate(-50%, -50%) scale(1.05);
  box-shadow: 0 8px 16px var(--shadow-light);
}

.card-slot--filled {
  border: none;
  animation: slideUp 0.5s ease;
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

.card-slot--empty:hover .placeholder-icon {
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
    width: 180px;
    height: 255px;
  }
}
</style>
