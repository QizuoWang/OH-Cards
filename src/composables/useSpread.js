import { ref, computed } from 'vue'

export function useSpread() {
  // 当前选中的牌阵
  const currentSpread = ref(null)

  // 槽位数据
  const slots = ref([])

  // 暂存区 - 已选的图卡和字卡
  const stagingCards = ref({
    graphs: [],
    words: []
  })

  // 配对好的卡牌
  const cardPairs = ref([])

  // 配对ID计数器
  let pairIdCounter = 0

  // 设置牌阵
  function setSpread(spread) {
    currentSpread.value = spread
    // 初始化槽位
    slots.value = Array.from({ length: spread.slots }, (_, index) => ({
      index,
      wordId: null,
      graphId: null,
      locked: false,
      position: spread.positions[index]
    }))
    // 清空暂存区
    clearStaging()
  }

  // 更新槽位
  function updateSlot(index, wordId, graphId) {
    if (index >= 0 && index < slots.value.length) {
      slots.value[index] = {
        ...slots.value[index],
        wordId,
        graphId,
        locked: true
      }
    }
  }

  // 添加卡牌到暂存区
  function addToStaging(graphs, words) {
    stagingCards.value.graphs = [...graphs]
    stagingCards.value.words = [...words]
  }

  // 从暂存区移除单张卡牌（用于配对时）
  function removeFromStaging(type, cardId) {
    if (type === 'graph') {
      stagingCards.value.graphs = stagingCards.value.graphs.filter(id => id !== cardId)
    } else if (type === 'word') {
      stagingCards.value.words = stagingCards.value.words.filter(id => id !== cardId)
    }
  }

  // 创建配对
  function createPair(graphId, wordId) {
    // 从暂存区移除
    removeFromStaging('graph', graphId)
    removeFromStaging('word', wordId)

    // 创建配对
    const pair = {
      id: `pair-${++pairIdCounter}`,
      graphId,
      wordId
    }
    cardPairs.value.push(pair)
    return pair.id
  }

  // 移除配对（拆分回暂存区）
  function removePair(pairId) {
    const pairIndex = cardPairs.value.findIndex(p => p.id === pairId)
    if (pairIndex > -1) {
      const pair = cardPairs.value[pairIndex]
      // 放回暂存区
      stagingCards.value.graphs.push(pair.graphId)
      stagingCards.value.words.push(pair.wordId)
      // 移除配对
      cardPairs.value.splice(pairIndex, 1)
    }
  }

  // 取消所有配对（拆分回暂存区）
  function unpairAll() {
    // 将所有配对的卡牌放回暂存区
    cardPairs.value.forEach(pair => {
      stagingCards.value.graphs.push(pair.graphId)
      stagingCards.value.words.push(pair.wordId)
    })
    // 清空配对列表
    cardPairs.value = []
  }

  // 取消单个槽位的配对（返回暂存区）
  function unpairSlot(slotIndex) {
    if (slotIndex >= 0 && slotIndex < slots.value.length) {
      const slot = slots.value[slotIndex]
      if (slot.locked && slot.wordId && slot.graphId) {
        // Return cards to staging
        stagingCards.value.graphs.push(slot.graphId)
        stagingCards.value.words.push(slot.wordId)

        // Clear slot
        slots.value[slotIndex] = {
          ...slot,
          wordId: null,
          graphId: null,
          locked: false
        }
      }
    }
  }

  // 取消所有配对（包括槽位中的）
  function unpairAllIncludingSlots() {
    // Unpair staging pairs
    unpairAll()

    // Unpair all slots
    slots.value.forEach((slot, index) => {
      if (slot.locked && slot.wordId && slot.graphId) {
        stagingCards.value.graphs.push(slot.graphId)
        stagingCards.value.words.push(slot.wordId)

        slots.value[index] = {
          ...slot,
          wordId: null,
          graphId: null,
          locked: false
        }
      }
    })
  }

  // 放置配对到槽位
  function placePairToSlot(slotIndex, pairId) {
    const pairIndex = cardPairs.value.findIndex(p => p.id === pairId)
    if (pairIndex > -1 && slotIndex >= 0 && slotIndex < slots.value.length) {
      const pair = cardPairs.value[pairIndex]
      // 更新槽位
      updateSlot(slotIndex, pair.wordId, pair.graphId)
      // 移除配对
      cardPairs.value.splice(pairIndex, 1)
      return true
    }
    return false
  }

  // 清空暂存区和配对
  function clearStaging() {
    stagingCards.value = { graphs: [], words: [] }
    cardPairs.value = []
    pairIdCounter = 0
  }

  // 重置牌阵（清空所有槽位和暂存区）
  function resetSpread() {
    if (currentSpread.value) {
      slots.value = slots.value.map(slot => ({
        ...slot,
        wordId: null,
        graphId: null,
        locked: false
      }))
      clearStaging()
    }
  }

  // 清除牌阵（返回选择界面）
  function clearSpread() {
    currentSpread.value = null
    slots.value = []
    clearStaging()
  }

  // 检查是否所有槽位都已填充
  const isComplete = computed(() => {
    return slots.value.length > 0 && slots.value.every(slot => slot.locked)
  })

  // 获取已填充的槽位数量
  const filledSlots = computed(() => {
    return slots.value.filter(slot => slot.locked).length
  })

  // 检查是否有配对的卡牌（暂存区或槽位中）
  const hasPairedCards = computed(() => {
    // Check staging pairs
    if (cardPairs.value.length > 0) return true

    // Check slots with cards
    return slots.value.some(slot => slot.locked && slot.wordId && slot.graphId)
  })

  // 获取已使用的卡牌（用于禁用已选卡牌）
  const usedCards = computed(() => {
    const words = new Set()
    const graphs = new Set()

    // 已放入槽位的卡牌
    slots.value.forEach(slot => {
      if (slot.locked) {
        if (slot.wordId) words.add(slot.wordId)
        if (slot.graphId) graphs.add(slot.graphId)
      }
    })

    // 暂存区的卡牌
    stagingCards.value.words.forEach(id => words.add(id))
    stagingCards.value.graphs.forEach(id => graphs.add(id))

    // 配对中的卡牌
    cardPairs.value.forEach(pair => {
      words.add(pair.wordId)
      graphs.add(pair.graphId)
    })

    return { words, graphs }
  })

  // 只放置字卡到槽位（等待图卡配对）
  function placeWordToSlot(slotIndex, wordId) {
    if (slotIndex >= 0 && slotIndex < slots.value.length) {
      slots.value[slotIndex] = {
        ...slots.value[slotIndex],
        wordId,
        graphId: null,  // 等待图卡
        locked: false   // 未完成配对
      }
    }
  }

  // 放置图卡到槽位（完成配对）
  function placeGraphToSlot(slotIndex, graphId) {
    if (slotIndex >= 0 && slotIndex < slots.value.length) {
      slots.value[slotIndex] = {
        ...slots.value[slotIndex],
        graphId,
        locked: true  // 配对完成
      }
      // 从暂存区移除该图卡
      removeFromStaging('graph', graphId)
    }
  }

  return {
    currentSpread,
    slots,
    stagingCards,
    cardPairs,
    setSpread,
    updateSlot,
    addToStaging,
    removeFromStaging,
    createPair,
    removePair,
    unpairAll,
    unpairSlot,
    unpairAllIncludingSlots,
    placePairToSlot,
    placeWordToSlot,
    placeGraphToSlot,
    clearStaging,
    resetSpread,
    clearSpread,
    isComplete,
    filledSlots,
    hasPairedCards,
    usedCards
  }
}
