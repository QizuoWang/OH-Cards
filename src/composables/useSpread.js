import { ref, computed } from 'vue'

export function useSpread() {
  // 当前选中的牌阵
  const currentSpread = ref(null)

  // 自由模式：已放置在画布上的配对（带有x, y位置）
  const placedPairs = ref([])

  // 暂存区 - 未配对的图卡和字卡
  const stagingCards = ref({
    graphs: [],
    words: []
  })

  // 已放置在画布上但未配对的单个卡牌
  const unpairedCardsOnBoard = ref([])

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

    // 创建配对并直接放到已放置配对中
    const pair = {
      id: `pair-${++pairIdCounter}`,
      graphId,
      wordId,
      x: 50,
      y: 50
    }
    placedPairs.value.push(pair)
    return pair.id
  }

  // 放置未配对的单个卡牌到画布
  function placeUnpairedCard(cardId, cardType, x, y, size) {
    // 从暂存区移除
    removeFromStaging(cardType, cardId)
    
    // 添加到未配对卡牌列表
    const card = {
      id: `unpaired-${cardId}`,
      cardId,
      cardType, // 'graph' or 'word'
      x,
      y,
      size
    }
    unpairedCardsOnBoard.value.push(card)
    return card.id
  }

  // 移除未配对的卡牌（返回到暂存区）
  function removeUnpairedCard(cardId) {
    const cardIndex = unpairedCardsOnBoard.value.findIndex(c => c.id === cardId)
    if (cardIndex > -1) {
      const card = unpairedCardsOnBoard.value[cardIndex]
      // 放回暂存区
      stagingCards.value[card.cardType === 'graph' ? 'graphs' : 'words'].push(card.cardId)
      // 移除未配对卡牌
      unpairedCardsOnBoard.value.splice(cardIndex, 1)
      return true
    }
    return false
  }

  // 在画布上配对两张卡牌
  function pairCardsOnBoard(card1Id, card2Id) {
    const card1Index = unpairedCardsOnBoard.value.findIndex(c => c.id === card1Id)
    const card2Index = unpairedCardsOnBoard.value.findIndex(c => c.id === card2Id)
    
    if (card1Index === -1 || card2Index === -1) return false
    
    const card1 = unpairedCardsOnBoard.value[card1Index]
    const card2 = unpairedCardsOnBoard.value[card2Index]
    
    // 验证一个是图卡，一个是字卡
    if (
      (card1.cardType === 'graph' && card2.cardType === 'word') ||
      (card1.cardType === 'word' && card2.cardType === 'graph')
    ) {
      const graphCard = card1.cardType === 'graph' ? card1 : card2
      const wordCard = card1.cardType === 'word' ? card1 : card2
      
      // 创建配对，使用第一张卡的位置
      const pair = {
        id: `pair-${++pairIdCounter}`,
        graphId: graphCard.cardId,
        wordId: wordCard.cardId,
        x: graphCard.x,
        y: graphCard.y
      }
      
      // 移除两张卡并添加配对
      const removeIndices = [card1Index, card2Index].sort((a, b) => b - a)
      removeIndices.forEach(idx => unpairedCardsOnBoard.value.splice(idx, 1))
      
      placedPairs.value.push(pair)
      return pair.id
    }
    
    return false
  }

  // 暂存区卡牌拖到板上未配对卡片进行配对
  function pairStagingWithBoard(stagingCardId, stagingCardType, boardCardId, boardCardType) {
    // 查找板上的未配对卡牌
    const boardCardIndex = unpairedCardsOnBoard.value.findIndex(c => c.id === boardCardId)
    if (boardCardIndex === -1) return false
    
    const boardCard = unpairedCardsOnBoard.value[boardCardIndex]
    
    // 验证一个是图卡，一个是字卡
    if (stagingCardType !== boardCardType) {
      const graphCardId = stagingCardType === 'graph' ? stagingCardId : boardCard.cardId
      const wordCardId = stagingCardType === 'word' ? stagingCardId : boardCard.cardId
      
      // 从暂存区移除卡牌
      removeFromStaging(stagingCardType, stagingCardId)
      
      // 创建配对，使用板上卡牌的位置
      const pair = {
        id: `pair-${++pairIdCounter}`,
        graphId: graphCardId,
        wordId: wordCardId,
        x: boardCard.x,
        y: boardCard.y
      }
      
      // 移除板上的未配对卡牌并添加配对
      unpairedCardsOnBoard.value.splice(boardCardIndex, 1)
      placedPairs.value.push(pair)
      
      return pair.id
    }
    
    return false
  }

  // 将配对放置到画布上（带有x, y坐标） - kept for compatibility
  function placePairOnCanvas(pairId, x, y) {
    // This function is no longer used in the new workflow
    // but kept for potential backwards compatibility
    return false
  }

  // 更新已放置配对的位置（也支持板上未配对单卡的位置更新）
  function updatePlacedPairPosition(pairId, x, y) {
    const pair = placedPairs.value.find(p => p.id === pairId)
    if (pair) {
      pair.x = x
      pair.y = y
      return true
    }
    const unpaired = unpairedCardsOnBoard.value.find(c => c.id === pairId)
    if (unpaired) {
      unpaired.x = x
      unpaired.y = y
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
    const pairIndex = unpairedCardsOnBoard.value.findIndex(p => p.id === pairId)
    if (pairIndex > -1) {
      const card = unpairedCardsOnBoard.value[pairIndex]
      // 放回暂存区
      stagingCards.value[card.cardType === 'graph' ? 'graphs' : 'words'].push(card.cardId)
      // 移除卡牌
      unpairedCardsOnBoard.value.splice(pairIndex, 1)
    }
  }

  // 取消所有配对（拆分回暂存区）
  function unpairAll() {
    // 将所有未配对卡牌放回暂存区
    unpairedCardsOnBoard.value.forEach(card => {
      stagingCards.value[card.cardType === 'graph' ? 'graphs' : 'words'].push(card.cardId)
    })
    // 清空未配对卡牌
    unpairedCardsOnBoard.value = []
  }

  // 取消所有配对（包括已放置的）
  function unpairAllIncludingPlaced() {
    // 取消未配对卡牌
    unpairAll()
    // 取消已放置的配对，放回暂存区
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
    unpairedCardsOnBoard.value = []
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

  // 检查是否有配对的卡牌（已放置）
  const hasPairedCards = computed(() => {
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

    // 未配对的卡牌
    unpairedCardsOnBoard.value.forEach(card => {
      if (card.cardType === 'word') {
        words.add(card.cardId)
      } else {
        graphs.add(card.cardId)
      }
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
    unpairedCardsOnBoard,
    setSpread,
    addToStaging,
    removeFromStaging,
    createPair,
    placeUnpairedCard,
    removeUnpairedCard,
    pairCardsOnBoard,
    pairStagingWithBoard,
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
