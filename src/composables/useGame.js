import { reactive, computed } from 'vue'

// ── Constants ────────────────────────────────────────────────────────────────

export const SUITS    = ['♥', '♦', '♣', '♠']
export const RANKS    = ['A','2','3','4','5','6','7','8','9','10','J','Q','K']
const CARD_VAL        = { A:11, 2:2, 3:3, 4:4, 5:5, 6:6, 7:7, 8:8, 9:9, 10:10, J:10, Q:10, K:10 }

export const TARGET    = 300
export const MAX_HANDS = 4
export const MAX_DISC  = 3
export const HAND_SIZE = 8
export const MAX_SEL   = 5

export const HAND_TYPES = [
  { key:'ROYAL_FLUSH',     name:'皇家同花顺', base:100, mult:8 },
  { key:'STRAIGHT_FLUSH',  name:'同花顺',     base:100, mult:8 },
  { key:'FOUR_OF_A_KIND',  name:'四条',       base:60,  mult:7 },
  { key:'FULL_HOUSE',      name:'葫芦',       base:40,  mult:4 },
  { key:'FLUSH',           name:'同花',       base:35,  mult:4 },
  { key:'STRAIGHT',        name:'顺子',       base:30,  mult:4 },
  { key:'THREE_OF_A_KIND', name:'三条',       base:30,  mult:3 },
  { key:'TWO_PAIR',        name:'两对',       base:20,  mult:2 },
  { key:'ONE_PAIR',        name:'对子',       base:10,  mult:2 },
  { key:'HIGH_CARD',       name:'高牌',       base:5,   mult:1 },
]
const HT = Object.fromEntries(HAND_TYPES.map(h => [h.key, h]))

// ── Pure Functions ───────────────────────────────────────────────────────────

function buildDeck() {
  return SUITS.flatMap(suit =>
    RANKS.map(rank => ({ suit, rank, value: CARD_VAL[rank], id: rank + suit }))
  )
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function rankIdx(rank) { return RANKS.indexOf(rank) }

export function detectHand(cards) {
  if (!cards.length) return null
  const n = cards.length

  const counts = {}
  for (const c of cards) counts[c.rank] = (counts[c.rank] || 0) + 1
  const freq = Object.values(counts).sort((a, b) => b - a)

  const isFlush = n === 5 && cards.every(c => c.suit === cards[0].suit)

  let isStraight = false
  if (n === 5) {
    const idxs = [...new Set(cards.map(c => rankIdx(c.rank)))].sort((a, b) => a - b)
    if (idxs.length === 5) {
      if (idxs[4] - idxs[0] === 4) {
        isStraight = true
      } else if (idxs[0] === 0) {
        const hi = idxs.map(i => i === 0 ? 13 : i).sort((a, b) => a - b)
        if (hi[4] - hi[0] === 4) isStraight = true
      }
    }
  }

  const isRoyal = isFlush && isStraight &&
    ['A','K','Q','J','10'].every(r => cards.some(c => c.rank === r))

  if (isRoyal)                          return HT.ROYAL_FLUSH
  if (isStraight && isFlush)            return HT.STRAIGHT_FLUSH
  if (freq[0] === 4)                    return HT.FOUR_OF_A_KIND
  if (freq[0] === 3 && freq[1] === 2)   return HT.FULL_HOUSE
  if (isFlush)                          return HT.FLUSH
  if (isStraight)                       return HT.STRAIGHT
  if (freq[0] === 3)                    return HT.THREE_OF_A_KIND
  if (freq[0] === 2 && freq[1] === 2)   return HT.TWO_PAIR
  if (freq[0] === 2)                    return HT.ONE_PAIR
  return HT.HIGH_CARD
}

export function calcScore(ht, cards) {
  return (ht.base + cards.reduce((s, c) => s + c.value, 0)) * ht.mult
}

// ── Composable ───────────────────────────────────────────────────────────────

export function useGame() {
  const state = reactive({
    deck:         [],
    hand:         [],
    selected:     [],
    score:        0,
    handsLeft:    MAX_HANDS,
    discardsLeft: MAX_DISC,
    status:       'playing', // playing | win | lose
  })

  const currentHand = computed(() =>
    state.selected.length ? detectHand(state.selected) : null
  )
  const currentScore = computed(() =>
    currentHand.value ? calcScore(currentHand.value, state.selected) : 0
  )
  const isMaxSelected = computed(() => state.selected.length >= MAX_SEL)

  function newGame() {
    const deck = shuffle(buildDeck())
    state.deck         = deck.slice(HAND_SIZE)
    state.hand         = deck.slice(0, HAND_SIZE).map((c, i) => ({ ...c, dealOrder: i }))
    state.selected     = []
    state.score        = 0
    state.handsLeft    = MAX_HANDS
    state.discardsLeft = MAX_DISC
    state.status       = 'playing'
  }

  function toggleSelect(id) {
    if (state.status !== 'playing') return
    const idx = state.selected.findIndex(c => c.id === id)
    if (idx !== -1) {
      state.selected.splice(idx, 1)
    } else {
      if (state.selected.length >= MAX_SEL) return
      const card = state.hand.find(c => c.id === id)
      if (card) state.selected.push(card)
    }
  }

  function replenish(removedIds) {
    const removed = new Set(removedIds)
    state.hand = state.hand.filter(c => !removed.has(c.id))
    const needed = HAND_SIZE - state.hand.length
    const newCards = state.deck.slice(0, needed).map((c, i) => ({ ...c, dealOrder: i }))
    state.hand  = [...state.hand, ...newCards]
    state.deck  = state.deck.slice(needed)
  }

  function playHand() {
    if (!state.selected.length || state.handsLeft === 0) return 0
    const ht  = detectHand(state.selected)
    const pts = calcScore(ht, state.selected)
    state.score    += pts
    state.handsLeft--
    replenish(state.selected.map(c => c.id))
    state.selected = []
    state.status = state.score >= TARGET ? 'win'
                 : state.handsLeft === 0 ? 'lose'
                 : 'playing'
    return pts
  }

  function discardHand() {
    if (!state.selected.length || state.discardsLeft === 0) return
    replenish(state.selected.map(c => c.id))
    state.selected     = []
    state.discardsLeft--
  }

  return {
    state,
    currentHand,
    currentScore,
    isMaxSelected,
    newGame,
    toggleSelect,
    playHand,
    discardHand,
  }
}
