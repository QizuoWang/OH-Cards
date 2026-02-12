# OhCards - Project Guide

## Commands

### Development
```bash
npm install          # Install dependencies
npm run dev          # Start dev server at http://localhost:5173 (auto-opens browser)
npm run build        # Build for production (outputs to dist/)
npm run preview      # Preview production build locally
```

### Testing
No testing framework configured. Consider adding Vitest for unit tests.

## Structure

```
src/
├── components/          # Vue components
│   ├── DeckSelector.vue      # First screen: choose card deck (OH-Cards active)
│   ├── PairCountSelector.vue # Second screen: choose 1-20 pairs
│   ├── SpreadBoard.vue       # Game board with free-form canvas
│   ├── PlacedPair.vue        # Draggable pair on canvas (400x575px)
│   ├── DrawModal.vue         # Modal for drawing cards
│   ├── CardDisplay.vue       # Displays word+graph card combination
│   ├── CardBrowser.vue       # Browse available cards
│   ├── CardStaging.vue       # Staging area for selected cards
│   └── ActionBar.vue         # Top bar with back/reset/save buttons
├── composables/         # Reusable composition functions
│   ├── useCardDeck.js        # Card deck management (shuffle, draw)
│   ├── useSpread.js          # Spread state (slots, staging, pairing)
│   └── useScreenshot.js      # Export spread as PNG (html2canvas)
├── config/
│   ├── spreads.js            # Spread definitions (DAILY, TIMELINE, LINEAR)
│   └── cardPaths.js          # Card deck paths and configurations
├── App.vue              # Root component (selector ↔ board routing)
├── main.js              # App entry point
└── style.css            # Global styles (CSS variables, resets)

public/Cards/
├── OH-Cards/            # Original OH Cards (currently in use)
│   ├── word/            # 88 word cards (PNG, 1-88.png) + back.jpg
│   └── graph/           # 88 graph cards (JPG, 1-88.jpg) + back.jpg
├── Morena/              # Future deck
├── Persona/             # Future deck
├── Personita/           # Future deck
└── Resilo/              # Future deck
```

### Key Logic
- **Card Drawing**: `DrawModal.vue` - Manual card selection with shuffled display order (Fisher-Yates shuffle on each modal open)
- **State Management**: `useSpread.js` - Manages placedPairs (free-form canvas), staging area, card pairing, and free positioning
- **Dynamic Spreads**: `createDynamicSpread()` - Generates canvas layouts based on pair count (1-20+)
- **Sandbox Mode**: `PlacedPair.vue` + `SpreadBoard.vue` - Free-form canvas where pairs (400×575px) can be dragged anywhere
- **Screenshot**: `useScreenshot.js` - Exports current canvas to PNG using html2canvas
- **Card Shuffling**: Cards are shuffled each time the draw modal opens, providing random display order while maintaining manual selection
- **Note**: `useCardDeck.js` exists but is not currently used (legacy code for sequential drawing)

## Style

### Naming Conventions
- **Components**: PascalCase (e.g., `SpreadSelector.vue`)
- **Composables**: camelCase with `use` prefix (e.g., `useCardDeck`)
- **Variables**: camelCase (e.g., `currentSpread`, `cardPairs`)
- **Constants**: SCREAMING_SNAKE_CASE (e.g., `SPREADS.DAILY`)

### Code Patterns
- **Vue 3 Composition API**: All components use `<script setup>`
- **Reactive State**: Uses `ref()` and `computed()` from Vue
- **No TypeScript**: Pure JavaScript (consider adding TS for type safety)
- **No Linting**: No ESLint/Prettier config (consider adding)
- **CSS Variables**: Defined in `:root` for theming (e.g., `--bg-primary`, `--text-primary`)

### Design Philosophy
- **Minimalist**: Pure white background (#ffffff), light gray accents
- **Desktop-first**: Optimized for 1920x1080, horizontal/projection use
- **No backend**: All state in memory (refreshing loses progress)
- **Professional**: Designed for psychologists/consultants

## Tech Stack

### Core
- **Vue 3.4.15** - Frontend framework (Composition API)
- **Vite 5.0.11** - Build tool and dev server
- **JavaScript** - No TypeScript

### Plugins & Libraries
- **@vitejs/plugin-vue 5.0.3** - Vue SFC support in Vite
- **html2canvas 1.4.1** - Screenshot/export functionality

### Build System
- **Vite**: Fast HMR, ES modules, optimized builds
- **Port**: 5173 (auto-opens browser on `npm run dev`)
- **Output**: `dist/` directory

### Assets
- **88 word cards**: PNG format in `public/Cards/OH-Cards/word/`
- **88 graph cards**: JPG format in `public/Cards/OH-Cards/graph/`
- **Card backsides**: `back.jpg` in each card type folder
- **Card overlay**: Graph cards display centered on word cards (60% size)
- **Future decks**: Morena, Persona, Personita, Resilo (in `public/Cards/`)

## Architecture Notes

### User Flow (v2.0: Deck + Sandbox Mode)
```
DeckSelector → select deck (OH-Cards active, others "Coming Soon")
    ↓
PairCountSelector → select 1-20 pairs (presets: 1-6, or custom range)
    ↓
SpreadBoard (Canvas Mode) → manages:
    - DrawModal (select cards from 88-card deck)
    - CardStaging (stage selected cards, create pairs)
    - PlacedPair (drag to canvas, reposition freely)
    - ActionBar (save, reset, back)
```

### Two-Step Card Drawing
OH Cards require drawing in sequence:
1. Select graph card from shuffled deck (cards appear in random order each time)
2. Select word card from shuffled deck (cards appear in random order each time)
3. Graph overlays on word card center

**Implementation**: `DrawModal.vue` shuffles the display order using Fisher-Yates algorithm whenever the modal opens, ensuring variety while maintaining manual selection control.

### Sandbox Mode (New in v2.0)
- **Canvas-based**: Free-form 100% width × 650px display area (on boards ≥1024px) with dashed border
- **Grid background**: 50px grid pattern for reference (10% opacity)
- **Draggable pairs**: 400×575px cards that can be moved anywhere on canvas
- **Position tracking**: Each pair stores x, y coordinates as percentages of canvas
- **Flexible layout**: Supports 1-20+ pairs (unlike old fixed spreads of 1/3/4)
- **Drag behavior**: Pairs can be freely repositioned after placement
- **Removal**: Hover over pair to reveal × button, click to return cards to staging

### Composable Pattern
Reusable logic extracted to composables:
- `useCardDeck()` - Legacy deck operations (not currently used, kept for potential future sequential drawing feature)
- `useSpread()` - Spread state (slots, staging, pairing logic)
- `useScreenshot()` - Export functionality

## Development Tips

### Adding New Spreads
Edit `src/config/spreads.js`:
```javascript
export const SPREADS = {
  NEW_SPREAD: {
    id: 'new-spread',
    name: '新牌阵名称',
    description: '描述',
    slots: 5,
    positions: [
      { x: 20, y: 50, label: '位置1' },
      // x, y are percentages (0-100)
    ]
  }
}
```

### Customizing Theme
Edit CSS variables in `src/style.css`:
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #333333;
  --accent: #666666;
  /* ... */
}
```

### Card Image Paths
Card paths are centralized in `src/config/cardPaths.js`:
- Word cards: `/Cards/OH-Cards/word/{1-88}.png`
- Graph cards: `/Cards/OH-Cards/graph/{1-88}.jpg`
- Word backside: `/Cards/OH-Cards/word/back.jpg`
- Graph backside: `/Cards/OH-Cards/graph/back.jpg`

The configuration supports multiple card decks for future expansion (Morena, Persona, Personita, Resilo).

## Potential Improvements

- Add TypeScript for type safety
- Add Vitest for unit testing
- Add ESLint + Prettier for code quality
- Add localStorage to persist state across refreshes
- Add mobile/responsive layout
- Add i18n for multi-language support
- Add accessibility improvements (ARIA labels, keyboard nav)
