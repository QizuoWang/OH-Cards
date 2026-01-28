import { ref, computed } from 'vue'

export function useSpread() {
  // 当前选中的牌阵
  const currentSpread = ref(null)

  // 槽位数据
  const slots = ref([])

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

  // 重置牌阵（清空所有槽位）
  function resetSpread() {
    if (currentSpread.value) {
      slots.value = slots.value.map(slot => ({
        ...slot,
        wordId: null,
        graphId: null,
        locked: false
      }))
    }
  }

  // 清除牌阵（返回选择界面）
  function clearSpread() {
    currentSpread.value = null
    slots.value = []
  }

  // 检查是否所有槽位都已填充
  const isComplete = computed(() => {
    return slots.value.length > 0 && slots.value.every(slot => slot.locked)
  })

  // 获取已填充的槽位数量
  const filledSlots = computed(() => {
    return slots.value.filter(slot => slot.locked).length
  })

  return {
    currentSpread,
    slots,
    setSpread,
    updateSlot,
    resetSpread,
    clearSpread,
    isComplete,
    filledSlots
  }
}
