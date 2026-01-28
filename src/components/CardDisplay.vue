<template>
  <div class="card-display" :class="{ 'card-display--small': size === 'small' }">
    <img
      v-if="wordId"
      :src="getWordPath(wordId)"
      class="word-card"
      alt="字卡"
      @error="handleImageError"
    />
    <img
      v-if="graphId"
      :src="getGraphPath(graphId)"
      class="graph-card"
      alt="图卡"
      @error="handleImageError"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  wordId: {
    type: Number,
    default: null
  },
  graphId: {
    type: Number,
    default: null
  },
  size: {
    type: String,
    default: 'normal', // 'normal' | 'small'
    validator: (value) => ['normal', 'small'].includes(value)
  }
})

// 获取字卡路径
function getWordPath(id) {
  return `/images/words/${id}.png`
}

// 获取图卡路径
function getGraphPath(id) {
  return `/images/graphs/${id}.jpg`
}

// 图片加载错误处理
function handleImageError(e) {
  console.error('图片加载失败:', e.target.src)
}
</script>

<style scoped>
.card-display {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.word-card {
  width: 100%;
  height: 100%;
  object-fit: contain;
  position: relative;
  z-index: 1;
}

.graph-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60%;
  height: 60%;
  object-fit: contain;
  z-index: 2;
}

/* 小尺寸样式 */
.card-display--small .graph-card {
  width: 55%;
  height: 55%;
}
</style>
