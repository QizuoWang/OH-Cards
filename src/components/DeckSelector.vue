<template>
  <div class="deck-selector">
    <div class="selector-header">
      <h1 class="title">Digital OH Consultant</h1>
      <p class="subtitle">选择卡牌套装</p>
    </div>

    <div class="deck-cards">
      <div
        v-for="deck in decks"
        :key="deck.id"
        class="deck-card"
        :class="{ disabled: !deck.active }"
        @click="deck.active && selectDeck(deck)"
      >
        <div class="card-icon">
          <span class="icon-deck">{{ getDeckEmoji(deck.id) }}</span>
        </div>
        <h2 class="card-title">{{ deck.name }}</h2>
        <p class="card-description">{{ deck.description }}</p>
        <div class="card-status">
          <span v-if="deck.active" class="badge-active">可用</span>
          <span v-else class="badge-coming">敬请期待</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <p class="footer-text">选择一个卡牌套装开始咨询</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CARD_DECKS } from '../config/cardPaths.js'

const emit = defineEmits(['select'])

const decks = ref([
  {
    id: 'oh-cards',
    name: 'OH Cards',
    description: '经典OH卡，包含88张图卡和88张字卡',
    active: true
  },
  {
    id: 'morena',
    name: 'Morena',
    description: '关系与人际探索，包含88张图卡和22张文字卡',
    active: true
  },
  {
    id: 'persona',
    name: 'Persona',
    description: '个人特质与身份认同，包含77张面部卡和33张互动卡',
    active: true
  },
  {
    id: 'personita',
    name: 'Personita',
    description: '内在个性与潜能探索，包含77张肖像卡和44张情景卡',
    active: true
  },
  {
    id: 'resilo',
    name: 'Resilo',
    description: '韧性与应对能力，包含99张动物卡和99张图片卡',
    active: true
  }
])

function selectDeck(deck) {
  emit('select', deck)
}

function getDeckEmoji(deckId) {
  const emojiMap = {
    'oh-cards': '🎴',
    'morena': '🌹',
    'persona': '👤',
    'personita': '👶',
    'resilo': '🦁'
  }
  return emojiMap[deckId] || '🎴'
}
</script>

<style scoped>
.deck-selector {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: var(--bg-primary);
}

.selector-header {
  text-align: center;
  margin-bottom: 60px;
  animation: slideUp 0.6s ease;
}

.title {
  font-size: 48px;
  font-weight: 300;
  color: var(--text-primary);
  margin-bottom: 10px;
  letter-spacing: 2px;
}

.subtitle {
  font-size: 20px;
  color: var(--text-secondary);
  font-weight: 300;
}

.deck-cards {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 24px;
  margin-bottom: 40px;
  animation: slideUp 0.6s ease 0.2s backwards;
  max-width: 1400px;
}

.deck-card {
  width: 240px;
  padding: 40px 30px;
  background: var(--bg-primary);
  border: 2px solid var(--border-color);
  border-radius: 16px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.deck-card:not(.disabled):hover {
  transform: translateY(-8px);
  border-color: var(--accent);
  box-shadow: 0 12px 24px var(--shadow-medium);
}

.deck-card.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.card-icon {
  margin-bottom: 24px;
  font-size: 64px;
}

.icon-deck {
  display: inline-block;
  width: 80px;
  height: 80px;
  line-height: 80px;
  background: var(--bg-secondary);
  border-radius: 12px;
  font-size: 48px;
}

.deck-card:hover:not(.disabled) .icon-deck {
  background: var(--accent);
  color: white;
}

.card-title {
  font-size: 22px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.card-description {
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 16px;
  line-height: 1.6;
  min-height: 36px;
}

.card-status {
  font-size: 13px;
  font-weight: 500;
}

.badge-active {
  display: inline-block;
  padding: 4px 12px;
  background: var(--accent);
  color: white;
  border-radius: 12px;
}

.badge-coming {
  display: inline-block;
  padding: 4px 12px;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  border-radius: 12px;
}

.footer {
  text-align: center;
  color: var(--text-secondary);
  font-size: 14px;
}

.footer-text {
  margin: 0;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 1400px) {
  .deck-cards {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .deck-cards {
    grid-template-columns: repeat(2, 1fr);
  }

  .deck-card {
    width: 200px;
  }
}
</style>
