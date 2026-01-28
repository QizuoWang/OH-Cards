// 牌阵配置
export const SPREADS = {
  DAILY: {
    id: 'daily',
    name: '每日指引',
    description: '单张卡牌，为今日提供指引',
    slots: 1,
    positions: [
      { x: 50, y: 50, label: '今日指引' }
    ]
  },
  TIMELINE: {
    id: 'timeline',
    name: '时间流',
    description: '三张卡牌，探索过去、现在与未来',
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
