import html2canvas from 'html2canvas'

export function useScreenshot() {
  // 捕获元素并保存为图片
  async function captureElement(elementRef, filename = 'OH卡牌阵') {
    if (!elementRef || !elementRef.value) {
      console.error('无效的元素引用')
      return false
    }

    try {
      // 获取截图区域 - 优先使用 .screenshot-area，否则使用 .board-content
      const targetElement = elementRef.value.querySelector('.screenshot-area')
        || elementRef.value.querySelector('.board-content')
        || elementRef.value

      // 获取元素的实际尺寸和位置
      const rect = targetElement.getBoundingClientRect()

      const canvas = await html2canvas(targetElement, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
        allowTaint: true,
        // 精确设置截图区域
        x: 0,
        y: 0,
        width: rect.width,
        height: rect.height,
        scrollX: 0,
        scrollY: 0,
        // 忽略某些元素
        ignoreElements: (element) => {
          // 忽略操作栏和暂存区
          return element.classList?.contains('action-bar')
            || element.classList?.contains('card-staging')
            || element.classList?.contains('card-browser-modal')
            || element.classList?.contains('draw-modal')
        }
      })

      // 转换为图片并下载
      const link = document.createElement('a')
      const timestamp = new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).replace(/[/:]/g, '-').replace(/\s/g, '_')

      link.download = `${filename}_${timestamp}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      return true
    } catch (error) {
      console.error('截图失败:', error)
      return false
    }
  }

  return {
    captureElement
  }
}
