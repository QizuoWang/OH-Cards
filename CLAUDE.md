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
│   ├── SpreadBoard.vue       # Game board with free-form canvas
│   ├── PlacedPair.vue        # Draggable pair or single card on canvas (400×575px)
│   ├── DrawModal.vue         # Modal for drawing cards
│   ├── CardDisplay.vue       # Displays word+graph card combination (or single card)
│   ├── CardBrowser.vue       # Browse available cards
│   ├── CardStaging.vue       # Staging area for selected cards (drag to board)
│   └── ActionBar.vue         # Top bar with back/reset/save buttons
├── composables/         # Reusable composition functions
│   ├── useCardDeck.js        # Card deck management (shuffle, draw) - legacy, not used
│   ├── useSpread.js          # Spread state (placedPairs, unpairedCardsOnBoard, staging)
│   └── useScreenshot.js      # Export spread as PNG (html2canvas)
├── config/
│   ├── spreads.js            # Spread definitions (DAILY, TIMELINE, LINEAR)
│   └── cardPaths.js          # Card deck paths and configurations
├── App.vue              # Root component (deck selection ↔ board routing)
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
- **State Management**: `useSpread.js` - Manages placedPairs, unpairedCardsOnBoard (single cards on canvas), staging area, pairing, and position updates for both pairs and single cards
- **Dynamic Spreads**: `createDynamicSpread()` - Generates canvas layout; pair count is set from DrawModal based on cards selected
- **Sandbox Mode**: `PlacedPair.vue` + `SpreadBoard.vue` - Free-form canvas: drag pairs or single cards from staging; both paired and unpaired cards can be moved on the board; pair by dragging one card onto another (or staging card onto board card)
- **Screenshot**: `useScreenshot.js` - Exports current canvas to PNG using html2canvas
- **Card Shuffling**: Cards are shuffled each time the draw modal opens
- **Note**: `useCardDeck.js` exists but is not currently used (legacy)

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

### User Flow (Deck → Board)
```
DeckSelector → select deck (OH-Cards active, others "Coming Soon")
    ↓
SpreadBoard (Canvas Mode) → manages:
    - DrawModal (opens on entry; select graph + word cards from 88-card deck)
    - CardStaging (drag single cards to canvas; pair on board by dragging card onto card)
    - PlacedPair (paired or unpaired; drag to reposition; × to remove)
    - ActionBar (save, reset, back, browse)
```

### Two-Step Card Drawing
OH Cards require drawing in sequence:
1. Select graph card from shuffled deck (cards appear in random order each time)
2. Select word card from shuffled deck (cards appear in random order each time)
3. Graph overlays on word card center

**Implementation**: `DrawModal.vue` shuffles the display order using Fisher-Yates algorithm whenever the modal opens, ensuring variety while maintaining manual selection control.

### Sandbox Mode
- **Canvas-based**: Free-form canvas with dashed border; grid background (50px, 10% opacity)
- **Single cards & pairs**: Drag from staging to canvas; single cards (graph or word) and paired cards both use PlacedPair; position updates apply to both (updatePlacedPairPosition in useSpread handles placedPairs and unpairedCardsOnBoard)
- **Draggable on board**: 400×575px (or scaled by pair count); drag to reposition anywhere
- **Pairing on board**: Drag one unpaired card onto another (graph+word), or drag from staging onto a board card
- **Removal**: Hover to reveal × button; click to return to staging (or split pair back to staging)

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
