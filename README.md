# 石头｜觉醒导师 - OH卡数字咨询师

一款专业的 OH 卡数字咨询 Web 应用，用于心理咨询师线下个案辅助或讲师投屏教学。

## ✨ 特性

- 🎴 **多卡组支持**：OH、Morena、Persona、Personita、Resilo 五个卡组
- 🎯 **灵活的配置**：自由选择 1-20+ 对卡牌组合
- 🎨 **沙盒模式**：将配对卡牌自由拖拽到画布任意位置
- 🎭 **真实抽牌体验**：两步抽牌（按卡组类型顺序），支持正面/背面抽选切换
- 🔍 **悬停放大预览**：抽牌阶段与卡牌浏览器支持悬停放大（抽牌仅正面模式生效）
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

### 1. 选择卡牌套装

启动应用后，您会看到五个可用卡牌套装：

- **OH Cards**：经典 OH 卡，包含 88 张图卡和 88 张字卡
- **Morena**：关系与人际探索，包含 88 张图片卡和 22 张轨迹卡
- **Persona**：个人特质与身份认同，包含 77 张面孔卡和 33 张互动卡
- **Personita**：内在个性与潜能探索，包含 77 张肖像卡和 44 张情景卡
- **Resilo**：韧性与应对能力，包含 99 张图片卡和 44 张动物卡

点击任一可用卡组进入画布。

### 2. 抽牌流程

1. **打开抽牌窗口**：进入画布后会自动弹出抽牌窗口
2. **第一步抽选**：先抽卡组的第一类型（如 OH 为图卡）
3. **第二步抽选**：再抽卡组的第二类型（如 OH 为字卡）
4. **正背切换**：可切换「正面抽选 / 背面抽选」，默认背面模式
5. **暂存区**：选中的两类卡牌进入暂存区，可拖到画布自由放置与配对

> 💡 **随机显示**：每次打开抽牌窗口，卡牌都会以随机顺序排列，增加抽牌的多样性和趣味性。

### 3. 沙盒模式操作

将卡牌从暂存区拖到画布，在画布上自由放置与配对：

- **放置卡牌**：从暂存区拖拽图卡或字卡到画布任意位置（可先放单张再配对）
- **配对**：将一张未配对的卡拖到另一张未配对的卡上（图卡+字卡），或从暂存区拖到画布上已有卡牌上配对
- **移动位置**：在画布上拖拽已放置的卡牌（单张或配对）重新定位
- **删除**：鼠标悬停在卡牌上，点击右上角的 × 按钮移除（返回暂存区或拆分配对）
- **网格参考**：浅色网格可帮助对齐位置

### 4. 操作功能

- **返回**：回到卡组选择界面（会清空当前牌阵）
- **重置**：清空当前画布内的所有卡牌，重新开始
- **浏览**：打开卡牌浏览器查看所有可用卡牌
- **保存图片**：将当前画布导出为 PNG 图片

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
│   └── Cards/
│       ├── OH-Cards/
│       │   ├── word/              # 88张字卡 (PNG) + back.jpg
│       │   └── graph/             # 88张图卡 (JPG) + back.jpg
│       ├── Morena/                # 已支持卡组
│       ├── Persona/               # 已支持卡组
│       ├── Personita/             # 已支持卡组
│       └── Resilo/                # 已支持卡组
├── src/
│   ├── components/
│   │   ├── DeckSelector.vue         # 卡牌套装选择器
│   │   ├── SpreadBoard.vue          # 画布桌面
│   │   ├── PlacedPair.vue           # 可拖拽的配对/单卡 (400×575px)
│   │   ├── DrawModal.vue            # 抽牌模态窗口
│   │   ├── CardDisplay.vue          # 卡牌显示组件
│   │   ├── CardStaging.vue          # 卡牌暂存区
│   │   ├── CardBrowser.vue          # 卡牌浏览器
│   │   └── ActionBar.vue            # 操作栏
│   ├── composables/
│   │   ├── useCardDeck.js          # 卡牌堆管理
│   │   ├── useSpread.js            # 牌阵状态管理
│   │   └── useScreenshot.js        # 截图功能
│   ├── config/
│   │   ├── spreads.js              # 牌阵配置
│   │   └── cardPaths.js            # 卡牌路径配置
│   ├── App.vue                     # 根组件
│   ├── main.js                     # 应用入口
│   └── style.css                   # 全局样式
├── index.html
├── vite.config.js
└── package.json
```

## 🎯 核心功能实现

### 弹性卡牌组合

卡牌数量由抽牌时选择的图卡/字卡数量决定，画布布局随对数动态调整；支持单张放置与在画布上自由配对。

### 沙盒模式

- **自由放置**：从暂存区拖单张或配对到画布任意位置；可在画布上拖单张到单张完成配对
- **位置调整**：已放置的单张或配对卡牌均可拖拽重新定位
- **快速删除**：悬停显示 × 按钮，移除或拆分配对回到暂存区
- **视觉辅助**：浅色网格作为位置参考
- **大卡牌显示**：适合投屏演示

### 卡牌随机显示

每次打开抽牌窗口时，使用 Fisher-Yates 洗牌算法随机排列卡牌显示顺序：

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

这确保了：
- 每次打开抽牌窗口，卡牌位置都不同
- 用户仍可自由选择任意卡牌
- 增加抽牌的随机性和趣味性

## 🎨 设计理念

- **极简主义**：纯白背景，浅灰元素，突出卡牌
- **专业感**：适合心理咨询师使用
- **仪式感**：正背抽选切换与随机抽牌流程，贴近实体体验
- **易用性**：直观的交互，清晰的视觉反馈

## 📝 注意事项

1. **无后端**：所有状态仅在浏览器内存中，刷新页面会丢失
2. **桌面优先**：最佳体验分辨率 1920x1080
3. **资源路径**：卡牌图片位于 `public/Cards/` 目录
4. **图片格式**：字卡为 PNG，图卡为 JPG
5. **多卡组支持**：当前已支持 OH、Morena、Persona、Personita、Resilo
6. **大卡牌尺寸**：画布上的配对卡牌为 400×575px，适合投屏展示
7. **卡牌对数**：支持 1-20+ 对，可自由组合任意数量

## 🔧 开发说明

### 动态布局计算

`src/composables/useSpread.js` 中的 `createDynamicSpread()` 函数：

```javascript
function createDynamicSpread(pairCount) {
  // 自动计算行列数
  // 生成位置坐标
  // 返回牌阵对象
}
```

支持自动调整布局：
- 1-3 对：单行显示
- 4-6 对：2 行 3 列
- 7-9 对：3 行 3 列
- 10+ 对：4 列多行

### 沙盒模式定制

修改 `src/components/PlacedPair.vue` 调整卡牌尺寸：

```css
.placed-pair {
  width: 400px;    /* 调整宽度 */
  height: 575px;   /* 调整高度 */
}
```

修改 `src/components/SpreadBoard.vue` 的画布样式：

```css
.board-canvas {
  width: calc(100% - 80px);
  height: calc(100vh - 380px);
  /* 调整 border、background 等 */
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

### 添加新卡组

编辑 `src/config/cardPaths.js` 添加新卡组配置：

```javascript
export const CARD_DECKS = {
  // ... 现有卡组
  NEW_DECK: {
    id: 'new-deck',
    name: '新卡组',
    basePath: '/Cards/NewDeck',
    word: {
      path: '/Cards/NewDeck/word',
      extension: '.png',
      count: 88,
      backside: '/Cards/NewDeck/word/back.jpg'
    },
    graph: {
      path: '/Cards/NewDeck/graph',
      extension: '.jpg',
      count: 88,
      backside: '/Cards/NewDeck/graph/back.jpg'
    }
  }
}
```

## 📄 许可证

本项目仅供学习和个人使用。

## 🙏 致谢

感谢 OH 卡的创造者 Moritz Egetmeyer 和 Ely Raman。

---

**开发者**: GitHub Copilot
**版本**: 1.0.0
**最后更新**: 2026-02-26
