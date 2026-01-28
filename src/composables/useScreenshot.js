import html2canvas from 'html2canvas'

export function useScreenshot() {
  // 捕获元素并保存为图片
  async function captureElement(elementRef, filename = 'OH卡牌阵') {
    if (!elementRef || !elementRef.value) {
      console.error('无效的元素引用')
      return false
    }

    try {
      const canvas = await html2canvas(elementRef.value, {
        backgroundColor: '#ffffff',
        scale: 2, // 高清截图
        logging: false,
        useCORS: true, // 允许跨域图片
        allowTaint: true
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
