// Card deck configurations
export const CARD_DECKS = {
  OH_CARDS: {
    id: 'oh-cards',
    name: 'OH Cards',
    basePath: '/Cards/OH-Cards',
    types: ['word', 'graph'],
    word: {
      path: '/Cards/OH-Cards/word',
      extension: '.png',
      count: 88,
      startId: 1,
      backside: '/Cards/OH-Cards/word/back.jpg'
    },
    graph: {
      path: '/Cards/OH-Cards/graph',
      extension: '.jpg',
      count: 88,
      startId: 1,
      backside: '/Cards/OH-Cards/graph/back.jpg'
    }
  },
  MORENA: {
    id: 'morena',
    name: 'Morena',
    basePath: '/Cards/Morena',
    types: ['picture', 'track'],
    picture: {
      path: '/Cards/Morena/picture',
      extension: '.jpg',
      count: 88,
      startId: 1,
      backside: '/Cards/Morena/picture/back.jpg'
    },
    track: {
      path: '/Cards/Morena/track',
      extension: '.jpg',
      count: 22,
      startId: 1,
      backside: '/Cards/Morena/track/back.jpg'
    }
  },
  PERSONA: {
    id: 'persona',
    name: 'Persona',
    basePath: '/Cards/Persona',
    types: ['face', 'interaction'],
    face: {
      path: '/Cards/Persona/face',
      extension: '.jpg',
      count: 77,
      startId: 1,
      backside: '/Cards/Persona/face/back.jpg'
    },
    interaction: {
      path: '/Cards/Persona/interaction',
      extension: '.jpg',
      count: 33,
      startId: 1,
      backside: '/Cards/Persona/interaction/back.jpg'
    }
  },
  PERSONITA: {
    id: 'personita',
    name: 'Personita',
    basePath: '/Cards/Personita',
    types: ['portrait', 'situation'],
    portrait: {
      path: '/Cards/Personita/portrait',
      extension: '.jpg',
      count: 77,
      startId: 1,
      backside: '/Cards/Personita/portrait/back.jpg'
    },
    situation: {
      path: '/Cards/Personita/situation',
      extension: '.jpg',
      count: 44,
      startId: 1,
      backside: '/Cards/Personita/situation/back.jpg'
    }
  },
  RESILO: {
    id: 'resilo',
    name: 'Resilo',
    basePath: '/Cards/Resilo',
    types: ['animal', 'picture'],
    animal: {
      path: '/Cards/Resilo/animal',
      extension: '.jpg',
      count: 44,
      startId: 1,
      backside: '/Cards/Resilo/animal/back.jpg'
    },
    picture: {
      path: '/Cards/Resilo/picture',
      extension: '.jpg',
      count: 99,
      startId: 1,
      backside: '/Cards/Resilo/picture/back.jpg'
    }
  }
}

// Default deck (currently OH Cards)
export const DEFAULT_DECK = CARD_DECKS.OH_CARDS

// Generic helper to get card path for any deck and type
export function getCardPath(typeKey, cardId, deck = DEFAULT_DECK) {
  const typeConfig = deck[typeKey]
  if (!typeConfig) {
    console.warn(`Type "${typeKey}" not found in deck "${deck.id}"`)
    return ''
  }
  return `${typeConfig.path}/${cardId}${typeConfig.extension}`
}

// Generic helper to get backside image for any deck and type
export function getCardBacksidePath(typeKey, deck = DEFAULT_DECK) {
  const typeConfig = deck[typeKey]
  if (!typeConfig) {
    console.warn(`Type "${typeKey}" not found in deck "${deck.id}"`)
    return ''
  }
  return typeConfig.backside
}

// Legacy helper functions for backward compatibility with OH Cards
export function getWordPath(id, deck = DEFAULT_DECK) {
  return getCardPath('word', id, deck)
}

export function getGraphPath(id, deck = DEFAULT_DECK) {
  return getCardPath('graph', id, deck)
}

export function getWordBacksidePath(deck = DEFAULT_DECK) {
  return getCardBacksidePath('word', deck)
}

export function getGraphBacksidePath(deck = DEFAULT_DECK) {
  return getCardBacksidePath('graph', deck)
}
