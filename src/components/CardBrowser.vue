<template>
  <Transition name="modal">
    <div v-if="visible" class="card-browser-modal" @click.self="$emit('close')">
      <div class="browser-content">
        <div class="browser-header">
          <h2>卡片浏览器</h2>
          <button class="close-btn" @click="$emit('close')">×</button>
        </div>

        <div class="browser-tabs">
          <button
            v-for="(typeKey, index) in deck.types"
            :key="index"
            :class="{ active: activeTab === index }"
            @click="activeTab = index"
          >
            {{ getTypeLabel(typeKey) }} ({{ deck[typeKey].count }}张)
          </button>
        </div>

        <div class="browser-grid">
          <div v-for="(typeKey, typeIndex) in deck.types" :key="typeIndex">
            <div v-if="activeTab === typeIndex" class="card-grid">
              <div
                v-for="id in generateCardIds(deck[typeKey])"
                :key="`${typeIndex}-${id}`"
                class="card-item"
                @mouseenter="showPreview(typeKey, id, $event)"
                @mousemove="updatePreviewPosition($event)"
                @mouseleave="hidePreview"
              >
                <img :src="getCardPath(typeKey, id, deck)" :alt="`${typeKey} ${id}`" />
                <span class="card-id">#{{ id }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 悬停放大预览 -->
      <div
        v-if="previewCard"
        class="card-preview"
        :style="previewStyle"
      >
        <img :src="previewCard.src" :alt="previewCard.label" />
        <span class="preview-id">{{ previewCard.label }}</span>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getCardPath, CARD_DECKS } from '../config/cardPaths.js'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  deck: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])

const activeTab = ref(0)

// 悬停预览
const previewCard = ref(null)
const previewStyle = ref({})

// 获取类型标签
function getTypeLabel(typeKey) {
  const labels = {
    'graph': '图卡',
    'word': '字卡',
    'picture': '图片卡',
    'track': '轨迹卡',
    'face': '面孔卡',
    'interaction': '互动卡',
    'portrait': '肖像卡',
    'situation': '情景卡',
    'animal': '动物卡'
  }
  return labels[typeKey] || typeKey
}

// 生成卡牌ID数组
function generateCardIds(typeConfig) {
  const startId = typeConfig.startId || 1
  const endId = startId + typeConfig.count - 1
  const ids = []
  for (let i = startId; i <= endId; i++) {
    ids.push(i)
  }
  return ids
}

// 显示预览
function showPreview(typeKey, cardId, event) {
  const rect = event.currentTarget.getBoundingClientRect()
  previewCard.value = {
    src: getCardPath(typeKey, cardId, props.deck),
    label: `#${cardId}`
  }

  // 计算预览位置，避免超出屏幕
  const previewWidth = 260
  const previewHeight = 380
  let left = rect.right + 16
  let top = rect.top + rect.height / 2 - previewHeight / 2

  // 水平方向调整
  if (left + previewWidth > window.innerWidth - 12) {
    left = rect.left - previewWidth - 16
  }

  // 垂直方向调整
  if (top < 12) {
    top = 12
  } else if (top + previewHeight > window.innerHeight - 12) {
    top = window.innerHeight - previewHeight - 12
  }

  previewStyle.value = {
    left: `${left}px`,
    top: `${top}px`,
  }
}

function updatePreviewPosition(event) {
  if (!previewCard.value) return

  const previewWidth = 260
  const previewHeight = 380
  let left = event.clientX + 24
  let top = event.clientY - previewHeight / 2

  if (left + previewWidth > window.innerWidth - 12) {
    left = event.clientX - previewWidth - 24
  }

  if (top < 12) {
    top = 12
  } else if (top + previewHeight > window.innerHeight - 12) {
    top = window.innerHeight - previewHeight - 12
  }

  previewStyle.value = {
    left: `${left}px`,
    top: `${top}px`
  }
}

// 隐藏预览
function hidePreview() {
  previewCard.value = null
}
</script>

<style scoped>
.card-browser-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1001;
}

.browser-content {
  width: 95vw;
  height: 90vh;
  background: var(--bg-primary);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.browser-header {
  padding: 24px 32px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.browser-header h2 {
  font-size: 24px;
  font-weight: 500;
}

.close-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  font-size: 28px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
}

.close-btn:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

.browser-tabs {
  display: flex;
  gap: 0;
  padding: 0 32px;
  border-bottom: 1px solid var(--border-color);
}

.browser-tabs button {
  padding: 16px 24px;
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 15px;
  font-weight: 500;
}

.browser-tabs button.active {
  color: var(--accent);
  border-bottom-color: var(--accent);
}

.browser-tabs button:hover:not(.active) {
  color: var(--text-primary);
}

.browser-grid {
  flex: 1;
  overflow-y: auto;
  padding: 32px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 20px;
  max-width: 1600px;
  margin: 0 auto;
}

.card-item {
  position: relative;
  aspect-ratio: 2/3;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px var(--shadow-light);
}

.card-item:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px var(--shadow-medium);
}

.card-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-id {
  position: absolute;
  bottom: 6px;
  right: 6px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

/* 模态窗口过渡 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .browser-content,
.modal-leave-active .browser-content {
  transition: transform 0.3s ease;
}

.modal-enter-from .browser-content,
.modal-leave-to .browser-content {
  transform: scale(0.9);
}

.card-preview {
  position: fixed;
  width: 260px;
  height: 380px;
  z-index: 1002;
  pointer-events: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
  animation: fadeIn 0.2s ease;
}

.card-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.preview-id {
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
</style>
