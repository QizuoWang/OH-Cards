// Card deck configurations
export const CARD_DECKS = {
  OH_CARDS: {
    id: 'oh-cards',
    name: 'OH Cards',
    basePath: '/Cards/OH-Cards',
    word: {
      path: '/Cards/OH-Cards/word',
      extension: '.png',
      count: 88,
      backside: '/Cards/OH-Cards/word/back.jpg'
    },
    graph: {
      path: '/Cards/OH-Cards/graph',
      extension: '.jpg',
      count: 88,
      backside: '/Cards/OH-Cards/graph/back.jpg'
    }
  },
  // Future decks can be added here
  MORENA: {
    id: 'morena',
    name: 'Morena',
    basePath: '/Cards/Morena',
    // Configuration for future use
  },
  PERSONA: {
    id: 'persona',
    name: 'Persona',
    basePath: '/Cards/Persona',
    // Configuration for future use
  },
  PERSONITA: {
    id: 'personita',
    name: 'Personita',
    basePath: '/Cards/Personita',
    // Configuration for future use
  },
  RESILO: {
    id: 'resilo',
    name: 'Resilo',
    basePath: '/Cards/Resilo',
    // Configuration for future use
  }
}

// Default deck (currently OH Cards)
export const DEFAULT_DECK = CARD_DECKS.OH_CARDS

// Helper functions
export function getWordPath(id, deck = DEFAULT_DECK) {
  return `${deck.word.path}/${id}${deck.word.extension}`
}

export function getGraphPath(id, deck = DEFAULT_DECK) {
  return `${deck.graph.path}/${id}${deck.graph.extension}`
}

export function getWordBacksidePath(deck = DEFAULT_DECK) {
  return deck.word.backside
}

export function getGraphBacksidePath(deck = DEFAULT_DECK) {
  return deck.graph.backside
}
