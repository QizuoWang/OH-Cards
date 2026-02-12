import { ref, computed } from 'vue'

export function useSpread() {
  // 当前选中的牌阵
  const currentSpread = ref(null)

  // 自由模式：已放置在画布上的配对（带有x, y位置）
  const placedPairs = ref([])

  // 暂存区 - 已选的图卡和字卡
  const stagingCards = ref({
    graphs: [],
    words: []
  })

  // 配对好的卡牌（但未放置在画布上）
  const cardPairs = ref([])

  // 配对ID计数器
  let pairIdCounter = 0

  // 设置牌阵
  function setSpread(spread) {
    currentSpread.value = spread
    // 清空暂存区和已放置的配对
    clearStaging()
    placedPairs.value = []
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

  // 将配对放置到画布上（带有x, y坐标）
  function placePairOnCanvas(pairId, x, y) {
    const pairIndex = cardPairs.value.findIndex(p => p.id === pairId)
    if (pairIndex > -1) {
      const pair = cardPairs.value[pairIndex]
      // 从卡牌配对中移除
      cardPairs.value.splice(pairIndex, 1)
      // 添加到已放置配对，带上位置
      placedPairs.value.push({
        id: pair.id,
        graphId: pair.graphId,
        wordId: pair.wordId,
        x: x || 50,
        y: y || 50
      })
      return true
    }
    return false
  }

  // 更新已放置配对的位置
  function updatePlacedPairPosition(pairId, x, y) {
    const pair = placedPairs.value.find(p => p.id === pairId)
    if (pair) {
      pair.x = x
      pair.y = y
      return true
    }
    return false
  }

  // 从画布移除配对（返回到准备配对状态或删除）
  function removePlacedPair(pairId) {
    const pairIndex = placedPairs.value.findIndex(p => p.id === pairId)
    if (pairIndex > -1) {
      const pair = placedPairs.value[pairIndex]
      // 放回到卡牌配对区（暂存区已经有了单张卡牌，返回已配对）
      // 或者直接返回单张卡牌到暂存区
      stagingCards.value.graphs.push(pair.graphId)
      stagingCards.value.words.push(pair.wordId)
      // 移除已放置配对
      placedPairs.value.splice(pairIndex, 1)
      return true
    }
    return false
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

  // 取消所有配对（包括已放置的）
  function unpairAllIncludingPlaced() {
    // 取消暂存区的配对
    unpairAll()
    // 取消已放置的配对
    placedPairs.value.forEach(pair => {
      stagingCards.value.graphs.push(pair.graphId)
      stagingCards.value.words.push(pair.wordId)
    })
    // 清空已放置配对
    placedPairs.value = []
  }

  // 清空暂存区和配对
  function clearStaging() {
    stagingCards.value = { graphs: [], words: [] }
    cardPairs.value = []
    pairIdCounter = 0
  }

  // 重置牌阵（清空所有配对和已放置配对）
  function resetSpread() {
    clearStaging()
    placedPairs.value = []
  }

  // 清除牌阵（返回选择界面）
  function clearSpread() {
    currentSpread.value = null
    placedPairs.value = []
    clearStaging()
  }

  // 检查是否有配对的卡牌（暂存区或已放置）
  const hasPairedCards = computed(() => {
    // Check unpaired pairs in staging
    if (cardPairs.value.length > 0) return true

    // Check placed pairs on canvas
    return placedPairs.value.length > 0
  })

  // 获取已使用的卡牌（用于禁用已选卡牌）
  const usedCards = computed(() => {
    const words = new Set()
    const graphs = new Set()

    // 已放置的卡牌
    placedPairs.value.forEach(pair => {
      words.add(pair.wordId)
      graphs.add(pair.graphId)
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

  // 根据配对数量生成动态牌阵
  function createDynamicSpread(pairCount, deckName = 'OH Cards') {
    // 计算网格布局的行列数
    let cols, rows
    
    if (pairCount <= 3) {
      cols = pairCount
      rows = 1
    } else if (pairCount <= 6) {
      cols = 3
      rows = 2
    } else if (pairCount <= 9) {
      cols = 3
      rows = 3
    } else if (pairCount <= 12) {
      cols = 4
      rows = 3
    } else {
      cols = 4
      rows = Math.ceil(pairCount / 4)
    }

    // 计算位置
    const positions = []
    let cardIndex = 0

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols && cardIndex < pairCount; col++) {
        // 计算X坐标 (10% 到 90%)
        const xStep = 80 / (cols - 1 || 1)
        const x = cols === 1 ? 50 : 10 + col * xStep

        // 计算Y坐标 (20% 到 80%)
        const yStep = 60 / (rows - 1 || 1)
        const y = rows === 1 ? 50 : 20 + row * yStep

        positions.push({
          x,
          y,
          label: `卡牌 ${cardIndex + 1}`
        })

        cardIndex++
      }
    }

    // 创建牌阵对象
    const spread = {
      id: `dynamic-${pairCount}`,
      name: `${pairCount}对卡牌`,
      description: `自定义${pairCount}对卡牌牌阵`,
      slots: pairCount,
      positions: positions,
      dynamic: true,
      pairCount: pairCount
    }

    return spread
  }

  return {
    currentSpread,
    placedPairs,
    stagingCards,
    cardPairs,
    setSpread,
    addToStaging,
    removeFromStaging,
    createPair,
    placePairOnCanvas,
    updatePlacedPairPosition,
    removePlacedPair,
    removePair,
    unpairAll,
    unpairAllIncludingPlaced,
    clearStaging,
    resetSpread,
    clearSpread,
    hasPairedCards,
    usedCards,
    createDynamicSpread
  }
}
