import { ref } from 'vue'

// Fisher-Yates 洗牌算法
function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// 创建1-88的数组
function createDeck() {
  return Array.from({ length: 88 }, (_, i) => i + 1)
}

export function useCardDeck() {
  // 字卡堆和图卡堆
  const wordDeck = ref([])
  const graphDeck = ref([])

  // 已抽取的卡牌索引
  const wordIndex = ref(0)
  const graphIndex = ref(0)

  // 初始化卡堆
  function initializeDeck() {
    wordDeck.value = shuffleArray(createDeck())
    graphDeck.value = shuffleArray(createDeck())
    wordIndex.value = 0
    graphIndex.value = 0
  }

  // 从字卡堆抽取一张
  function drawWord() {
    if (wordIndex.value >= wordDeck.value.length) {
      // 如果卡堆用完，重新洗牌
      wordDeck.value = shuffleArray(createDeck())
      wordIndex.value = 0
    }
    const card = wordDeck.value[wordIndex.value]
    wordIndex.value++
    return card
  }

  // 从图卡堆抽取一张
  function drawGraph() {
    if (graphIndex.value >= graphDeck.value.length) {
      // 如果卡堆用完，重新洗牌
      graphDeck.value = shuffleArray(createDeck())
      graphIndex.value = 0
    }
    const card = graphDeck.value[graphIndex.value]
    graphIndex.value++
    return card
  }

  // 重置卡堆
  function resetDeck() {
    initializeDeck()
  }

  // 获取剩余卡牌数量
  function getRemainingCards() {
    return {
      words: wordDeck.value.length - wordIndex.value,
      graphs: graphDeck.value.length - graphIndex.value
    }
  }

  // 初始化
  initializeDeck()

  return {
    drawWord,
    drawGraph,
    resetDeck,
    getRemainingCards
  }
}
