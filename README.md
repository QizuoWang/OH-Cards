# Digital OH Consultant - OH卡数字咨询师

一款专业的 OH 卡数字咨询 Web 应用，用于心理咨询师线下个案辅助或讲师投屏教学。

## ✨ 特性

- 🎴 **完整的 OH 卡体验**：88张字卡 + 88张图卡，完全还原实体卡牌
- 🎯 **三种经典牌阵**：每日指引、时间流、线性排列
- 🎨 **极简设计**：纯白简约风格，突出卡牌视觉
- 🎭 **真实抽牌体验**：两步抽牌（字卡→图卡），翻转动画，仪式感十足
- 💾 **保存功能**：一键导出牌阵为高清图片
- 🖥️ **桌面优先**：专为横屏/投屏设计

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📖 使用指南

### 1. 选择牌阵

启动应用后，您会看到三个牌阵选项：

- **每日指引**（1张卡牌）：快速获取今日指引
- **时间流**（3张卡牌）：探索过去、现在、未来
- **线性排列**（4张卡牌）：深度探索问题

点击任意牌阵卡片进入抽牌界面。

### 2. 抽牌流程

1. **点击空槽位**：点击任意空的卡槽
2. **选择字卡**：从88张背面朝上的字卡中点击任意一张
3. **选择图卡**：自动切换到图卡堆，从88张图卡中点击任意一张
4. **查看结果**：图卡会叠加在字卡中央，组合显示在槽位中

### 3. 操作功能

- **返回**：回到牌阵选择界面（会清空当前牌阵）
- **重置**：清空当前牌阵，重新洗牌
- **保存图片**：将当前牌阵导出为 PNG 图片

## 🎴 OH 卡说明

OH 卡是一种心理投射工具，由两部分组成：

- **字卡（88张）**：边缘有文字，中间空白
- **图卡（88张）**：各种图案

使用时，图卡叠加在字卡的中间空白区域，形成独特的组合，用于心理咨询、自我探索等场景。

## 🛠️ 技术栈

- **框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **语言**：JavaScript / HTML5 / CSS3
- **依赖**：html2canvas（截图功能）

## 📁 项目结构

```
OhCards/
├── public/
│   └── images/
│       ├── graphs/           # 88张图卡 (JPG)
│       └── words/            # 88张字卡 (PNG)
├── src/
│   ├── components/
│   │   ├── SpreadSelector.vue      # 牌阵选择器
│   │   ├── SpreadBoard.vue         # 牌阵桌面
│   │   ├── CardSlot.vue            # 卡槽组件
│   │   ├── DrawModal.vue           # 抽牌模态窗口
│   │   ├── CardDisplay.vue         # 卡牌显示组件
│   │   └── ActionBar.vue           # 操作栏
│   ├── composables/
│   │   ├── useCardDeck.js          # 卡牌堆管理
│   │   ├── useSpread.js            # 牌阵状态管理
│   │   └── useScreenshot.js        # 截图功能
│   ├── config/
│   │   └── spreads.js              # 牌阵配置
│   ├── App.vue                     # 根组件
│   ├── main.js                     # 应用入口
│   └── style.css                   # 全局样式
├── index.html
├── vite.config.js
└── package.json
```

## 🎯 核心功能实现

### 洗牌算法

使用 Fisher-Yates 洗牌算法确保真随机：

```javascript
function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
```

### 两步抽牌

OH 卡的特殊规则：

1. 先从字卡堆抽取一张
2. 再从图卡堆抽取一张
3. 图卡叠加在字卡上显示

### 卡牌叠加

使用 CSS 绝对定位实现图卡居中叠加：

```css
.word-card {
  width: 100%;
  height: 100%;
}

.graph-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60%;
  height: 60%;
}
```

## 🎨 设计理念

- **极简主义**：纯白背景，浅灰元素，突出卡牌
- **专业感**：适合心理咨询师使用
- **仪式感**：翻转动画，还原实体抽牌体验
- **易用性**：直观的交互，清晰的视觉反馈

## 📝 注意事项

1. **无后端**：所有状态仅在浏览器内存中，刷新页面会丢失
2. **桌面优先**：最佳体验分辨率 1920x1080
3. **资源路径**：卡牌图片位于 `public/images/` 目录
4. **图片格式**：字卡为 PNG，图卡为 JPG

## 🔧 开发说明

### 添加新牌阵

编辑 `src/config/spreads.js`：

```javascript
export const SPREADS = {
  NEW_SPREAD: {
    id: 'new-spread',
    name: '新牌阵',
    description: '描述',
    slots: 5,
    positions: [
      { x: 20, y: 50, label: '位置1' },
      // ... 更多位置
    ]
  }
}
```

### 自定义样式

编辑 `src/style.css` 中的 CSS 变量：

```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #333333;
  --accent: #666666;
  /* ... */
}
```

## 📄 许可证

本项目仅供学习和个人使用。

## 🙏 致谢

感谢 OH 卡的创造者 Moritz Egetmeyer 和 Ely Raman。

---

**开发者**: Claude Code
**版本**: 1.0.0
**最后更新**: 2025-01-28
