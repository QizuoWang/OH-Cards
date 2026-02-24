// 牌阵配置
export const SPREADS = {
  // OH CARDS 牌阵
  DAILY: {
    id: 'daily',
    name: '每日指引',
    description: '单张卡牌，为今日提供指引',
    deck: 'oh-cards',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日指引' }
    ]
  },
  TIMELINE: {
    id: 'timeline',
    name: '时间流',
    description: '三张卡牌，探索过去、现在与未来',
    deck: 'oh-cards',
    slots: 3,
    positions: [
      { x: 20, y: 50, label: '过去' },
      { x: 50, y: 50, label: '现在' },
      { x: 80, y: 50, label: '未来' }
    ]
  },
  LINEAR: {
    id: 'linear',
    name: '线性排列',
    description: '四张卡牌，深度探索问题',
    deck: 'oh-cards',
    slots: 4,
    positions: [
      { x: 15, y: 50, label: '位置1' },
      { x: 38, y: 50, label: '位置2' },
      { x: 62, y: 50, label: '位置3' },
      { x: 85, y: 50, label: '位置4' }
    ]
  },

  // MORENA 牌阵
  MORENA_DAILY: {
    id: 'morena-daily',
    name: 'Morena 每日',
    description: '单张卡牌，为今日关系提供指引',
    deck: 'morena',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日指引' }
    ]
  },
  MORENA_TIMELINE: {
    id: 'morena-timeline',
    name: 'Morena 时间流',
    description: '三张卡牌，探索关系过去、现在与未来',
    deck: 'morena',
    slots: 3,
    positions: [
      { x: 20, y: 50, label: '过去' },
      { x: 50, y: 50, label: '现在' },
      { x: 80, y: 50, label: '未来' }
    ]
  },
  MORENA_LINEAR: {
    id: 'morena-linear',
    name: 'Morena 线性排列',
    description: '四张卡牌，深度探索关系问题',
    deck: 'morena',
    slots: 4,
    positions: [
      { x: 15, y: 50, label: '位置1' },
      { x: 38, y: 50, label: '位置2' },
      { x: 62, y: 50, label: '位置3' },
      { x: 85, y: 50, label: '位置4' }
    ]
  },

  // PERSONA 牌阵
  PERSONA_DAILY: {
    id: 'persona-daily',
    name: 'Persona 每日',
    description: '单张卡牌，探索个人特质',
    deck: 'persona',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日启示' }
    ]
  },
  PERSONA_TIMELINE: {
    id: 'persona-timeline',
    name: 'Persona 时间流',
    description: '三张卡牌，探索个人成长',
    deck: 'persona',
    slots: 3,
    positions: [
      { x: 20, y: 50, label: '过去' },
      { x: 50, y: 50, label: '现在' },
      { x: 80, y: 50, label: '未来' }
    ]
  },
  PERSONA_LINEAR: {
    id: 'persona-linear',
    name: 'Persona 线性排列',
    description: '四张卡牌，深度探索身份认同',
    deck: 'persona',
    slots: 4,
    positions: [
      { x: 15, y: 50, label: '位置1' },
      { x: 38, y: 50, label: '位置2' },
      { x: 62, y: 50, label: '位置3' },
      { x: 85, y: 50, label: '位置4' }
    ]
  },

  // PERSONITA 牌阵
  PERSONITA_DAILY: {
    id: 'personita-daily',
    name: 'Personita 每日',
    description: '单张卡牌，发现内在潜能',
    deck: 'personita',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日启示' }
    ]
  },
  PERSONITA_TIMELINE: {
    id: 'personita-timeline',
    name: 'Personita 时间流',
    description: '三张卡牌，探索内在成长',
    deck: 'personita',
    slots: 3,
    positions: [
      { x: 20, y: 50, label: '过去' },
      { x: 50, y: 50, label: '现在' },
      { x: 80, y: 50, label: '未来' }
    ]
  },
  PERSONITA_LINEAR: {
    id: 'personita-linear',
    name: 'Personita 线性排列',
    description: '四张卡牌，深度探索个性潜能',
    deck: 'personita',
    slots: 4,
    positions: [
      { x: 15, y: 50, label: '位置1' },
      { x: 38, y: 50, label: '位置2' },
      { x: 62, y: 50, label: '位置3' },
      { x: 85, y: 50, label: '位置4' }
    ]
  },

  // RESILO 牌阵
  RESILO_DAILY: {
    id: 'resilo-daily',
    name: 'Resilo 每日',
    description: '单张卡牌，增强今日韧性',
    deck: 'resilo',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日启示' }
    ]
  },
  RESILO_TIMELINE: {
    id: 'resilo-timeline',
    name: 'Resilo 时间流',
    description: '三张卡牌，探索韧性发展',
    deck: 'resilo',
    slots: 3,
    positions: [
      { x: 20, y: 50, label: '过去' },
      { x: 50, y: 50, label: '现在' },
      { x: 80, y: 50, label: '未来' }
    ]
  },
  RESILO_LINEAR: {
    id: 'resilo-linear',
    name: 'Resilo 线性排列',
    description: '四张卡牌，深度探索应对能力',
    deck: 'resilo',
    slots: 4,
    positions: [
      { x: 15, y: 50, label: '位置1' },
      { x: 38, y: 50, label: '位置2' },
      { x: 62, y: 50, label: '位置3' },
      { x: 85, y: 50, label: '位置4' }
    ]
  }
}

// 获取所有牌阵列表
export function getAllSpreads() {
  return Object.values(SPREADS)
}

// 根据ID获取牌阵
export function getSpreadById(id) {
  return Object.values(SPREADS).find(spread => spread.id === id)
}

// 根据卡组ID获取该卡组的所有牌阵
export function getSpreadsByDeckId(deckId) {
  return Object.values(SPREADS).filter(spread => spread.deck === deckId)
}
