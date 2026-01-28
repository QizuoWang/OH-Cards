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
            :class="{ active: activeTab === 'graphs' }"
            @click="activeTab = 'graphs'"
          >
            图卡 (88张)
          </button>
          <button
            :class="{ active: activeTab === 'words' }"
            @click="activeTab = 'words'"
          >
            字卡 (88张)
          </button>
        </div>

        <div class="browser-grid">
          <div v-if="activeTab === 'graphs'" class="card-grid">
            <div
              v-for="id in 88"
              :key="`graph-${id}`"
              class="card-item"
              @mouseenter="showPreview('graph', id, $event)"
              @mouseleave="hidePreview"
            >
              <img :src="getGraphPath(id)" :alt="`图卡 ${id}`" />
              <span class="card-id">#{{ id }}</span>
            </div>
          </div>

          <div v-if="activeTab === 'words'" class="card-grid">
            <div
              v-for="id in 88"
              :key="`word-${id}`"
              class="card-item"
              @mouseenter="showPreview('word', id, $event)"
              @mouseleave="hidePreview"
            >
              <img :src="getWordPath(id)" :alt="`字卡 ${id}`" />
              <span class="card-id">#{{ id }}</span>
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
import { ref } from 'vue'

defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const activeTab = ref('graphs')

// 悬停预览
const previewCard = ref(null)
const previewStyle = ref({})

function getGraphPath(id) {
  return `/images/graphs/${id}.jpg`
}

function getWordPath(id) {
  return `/images/words/${id}.png`
}

// 显示预览
function showPreview(type, cardId, event) {
  const rect = event.target.getBoundingClientRect()
  previewCard.value = {
    src: type === 'graph' ? getGraphPath(cardId) : getWordPath(cardId),
    label: `#${cardId}`
  }

  // 计算预览位置，避免超出屏幕
  const previewWidth = 240
  const previewHeight = 340
  let left = rect.left + rect.width / 2
  let top = rect.top + rect.height / 2

  // 水平方向调整
  if (left + previewWidth / 2 > window.innerWidth) {
    left = window.innerWidth - previewWidth / 2 - 20
  } else if (left - previewWidth / 2 < 0) {
    left = previewWidth / 2 + 20
  }

  // 垂直方向调整
  if (top + previewHeight / 2 > window.innerHeight) {
    top = window.innerHeight - previewHeight / 2 - 20
  } else if (top - previewHeight / 2 < 0) {
    top = previewHeight / 2 + 20
  }

  previewStyle.value = {
    left: `${left}px`,
    top: `${top}px`,
    transform: 'translate(-50%, -50%)'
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
  width: 240px;
  height: 340px;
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
