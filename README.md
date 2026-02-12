# Digital OH Consultant - OH卡数字咨询师

一款专业的 OH 卡数字咨询 Web 应用，用于心理咨询师线下个案辅助或讲师投屏教学。

## ✨ 特性

- 🎴 **完整的 OH 卡体验**：88张字卡 + 88张图卡，完全还原实体卡牌
- 🎯 **灵活的配置**：自由选择 1-20+ 对卡牌组合
- 🎨 **沙盒模式**：将配对卡牌自由拖拽到画布任意位置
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

### 1. 选择卡牌套装

启动应用后，您会看到五个卡牌套装选项：

- **OH Cards**（可用）：经典 OH 卡，包含 88 张图卡和 88 张字卡
- **Morena**、**Persona**、**Personita**、**Resilo**（敬请期待）：未来扩展卡组

点击"OH Cards"进入下一步。

### 2. 选择卡牌对数

您可以选择要使用的卡牌对数：

- **快速预设**：点击 1-6 中的任意数字
- **自定义数量**：使用滑块选择 1-20+ 对卡牌

例如：
- **1 对**：快速指导
- **3 对**：标准组合
- **5-10 对**：深度探索

### 3. 抽牌流程

1. **打开抽牌窗口**：进入画布后会自动弹出抽牌窗口
2. **选择图卡**：从 88 张背面朝上的图卡中点击任意一张（每次打开顺序随机）
3. **选择字卡**：自动切换到字卡堆，从 88 张字卡中点击任意一张（每次打开顺序随机）
4. **创建配对**：卡牌在暂存区自动配对

> 💡 **随机显示**：每次打开抽牌窗口，卡牌都会以随机顺序排列，增加抽牌的多样性和趣味性。

### 4. 沙盒模式操作

将配对卡牌拖拽到画布中央的白色区域：

- **放置卡牌**：从暂存区拖拽配对到画布任意位置
- **移动位置**：在画布上拖拽已放置的卡牌重新定位
- **删除卡牌**：鼠标悬停在卡牌上，点击右上角的 × 按钮移除
- **网格参考**：浅色网格可帮助对齐位置

### 5. 操作功能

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
│       ├── Morena/                # 未来扩展卡组
│       ├── Persona/               # 未来扩展卡组
│       ├── Personita/             # 未来扩展卡组
│       └── Resilo/                # 未来扩展卡组
├── src/
│   ├── components/
│   │   ├── DeckSelector.vue         # 卡牌套装选择器
│   │   ├── PairCountSelector.vue    # 卡牌对数选择器
│   │   ├── SpreadBoard.vue          # 画布桌面
│   │   ├── PlacedPair.vue           # 可拖拽的配对 (400×575px)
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

### 弹性卡牌组合（v2.0）

用户可以灵活选择 1-20+ 对卡牌，无需固定牌阵：

1. **快速预设**：1、2、3、4、5、6 对（常见组合）
2. **自定义范围**：通过滑块选择任意数量（1-20+）
3. **动态布局**：根据选择的对数自动计算画布布局

### 沙盒模式（v2.0）

替代传统的固定槽位设计：

- **自由放置**：配对卡牌可拖拽到画布任意位置
- **位置调整**：已放置的卡牌可随时拖拽重新定位
- **快速删除**：悬停显示删除按钮，一键移除卡牌
- **视觉辅助**：50px 网格作为位置参考
- **大卡牌显示**：400×575px，相比之前 160×230px 扩大了 2.5 倍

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
- **仪式感**：翻转动画，还原实体抽牌体验
- **易用性**：直观的交互，清晰的视觉反馈

## 📝 注意事项

1. **无后端**：所有状态仅在浏览器内存中，刷新页面会丢失
2. **桌面优先**：最佳体验分辨率 1920x1080
3. **资源路径**：卡牌图片位于 `public/Cards/` 目录
4. **图片格式**：字卡为 PNG，图卡为 JPG
5. **多卡组支持**：已预留 Morena、Persona、Personita、Resilo 等卡组扩展位置
6. **大卡牌尺寸**：画布上的配对卡牌为 400×575px，适合投屏展示
7. **卡牌对数**：支持 1-20+ 对，可自由组合任意数量

## 🔧 开发说明

### 弹性卡牌对数

修改 `src/components/PairCountSelector.vue` 中的预设选项：

```javascript
const pairOptions = [1, 2, 3, 4, 5, 6]  // 快速预设
// 用户也可通过滑块选择自定义数量 (1-20)
```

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

**开发者**: Claude Code
**版本**: 1.0.0
**最后更新**: 2025-01-28
