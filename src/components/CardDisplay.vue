<template>
  <div class="card-display" :class="{ 
    'card-display--small': size === 'small',
    'card-display--graph-only': graphId && !wordId
  }">
    <img
      v-if="wordId"
      :src="getWordPath(wordId)"
      class="word-card"
      draggable="false"
      alt="字卡"
      @error="handleImageError"
    />
    <img
      v-if="graphId"
      :src="getGraphPath(graphId)"
      class="graph-card"
      draggable="false"
      alt="图卡"
      @error="handleImageError"
    />
  </div>
</template>

<script setup>
import { getCardPath, CARD_DECKS } from '../config/cardPaths.js'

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
  },
  deck: {
    type: Object,
    default: () => CARD_DECKS.OH_CARDS
  }
})

// 获取word卡的路径
function getWordPath(id) {
  // 对于OH Cards，使用'word'；对于其他卡组，映射到第二种类型
  const typeKey = props.deck.types[1] || 'word'
  return getCardPath(typeKey, id, props.deck)
}

// 获取graph卡的路径
function getGraphPath(id) {
  // 对于OH Cards，使用'graph'；对于其他卡组，映射到第一种类型
  const typeKey = props.deck.types[0] || 'graph'
  return getCardPath(typeKey, id, props.deck)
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

/* 当只有图卡（未配对）时，图卡应该填满容器，与字卡大小一致 */
.card-display--graph-only .graph-card {
  position: relative;
  top: 0;
  left: 0;
  transform: none;
  width: 100%;
  height: 100%;
  z-index: 1;
}

/* 小尺寸样式 */
.card-display--small .graph-card {
  width: 55%;
  height: 55%;
}
</style>
