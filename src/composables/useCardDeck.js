import { ref } from 'vue'
import { CARD_DECKS } from '../config/cardPaths.js'

// Fisher-Yates 洗牌算法
function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// 根据数量创建数组，支持自定义起始ID
function createDeckArray(count, startId = 1) {
  return Array.from({ length: count }, (_, i) => startId + i)
}

export function useCardDeck(deckConfig = CARD_DECKS.OH_CARDS) {
  // 获取卡组的两种类型
  const [type1Key, type2Key] = deckConfig.types
  const type1Config = deckConfig[type1Key]
  const type2Config = deckConfig[type2Key]

  // 两种卡牌堆
  const type1Deck = ref([])
  const type2Deck = ref([])

  // 已抽取的卡牌索引
  const type1Index = ref(0)
  const type2Index = ref(0)

  // 初始化卡堆
  function initializeDeck() {
    const type1StartId = type1Config.startId || 1
    const type2StartId = type2Config.startId || 1
    
    type1Deck.value = shuffleArray(createDeckArray(type1Config.count, type1StartId))
    type2Deck.value = shuffleArray(createDeckArray(type2Config.count, type2StartId))
    type1Index.value = 0
    type2Index.value = 0
  }

  // 从第一种卡牌堆抽取一张
  function drawType1() {
    if (type1Index.value >= type1Deck.value.length) {
      // 如果卡堆用完，重新洗牌
      const startId = type1Config.startId || 1
      type1Deck.value = shuffleArray(createDeckArray(type1Config.count, startId))
      type1Index.value = 0
    }
    const card = type1Deck.value[type1Index.value]
    type1Index.value++
    return card
  }

  // 从第二种卡牌堆抽取一张
  function drawType2() {
    if (type2Index.value >= type2Deck.value.length) {
      // 如果卡堆用完，重新洗牌
      const startId = type2Config.startId || 1
      type2Deck.value = shuffleArray(createDeckArray(type2Config.count, startId))
      type2Index.value = 0
    }
    const card = type2Deck.value[type2Index.value]
    type2Index.value++
    return card
  }

  // 通用抽取方法
  function drawCard(typeKey) {
    if (typeKey === type1Key) {
      return drawType1()
    } else if (typeKey === type2Key) {
      return drawType2()
    } else {
      console.warn(`Unknown card type: ${typeKey}`)
      return null
    }
  }

  // 重置卡堆
  function resetDeck() {
    initializeDeck()
  }

  // 获取剩余卡牌数量
  function getRemainingCards() {
    return {
      [type1Key]: type1Deck.value.length - type1Index.value,
      [type2Key]: type2Deck.value.length - type2Index.value
    }
  }

  // 初始化
  initializeDeck()

  return {
    drawType1,
    drawType2,
    drawCard,
    resetDeck,
    getRemainingCards,
    type1Key,
    type2Key,
    type1Config,
    type2Config
  }
}
