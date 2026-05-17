<template>
  <div class="play-zone" ref="zoneRef">
    <div class="hand-type-badge" :class="{ neutral: !currentHand }">
      {{ currentHand ? `${currentHand.name}  ·  ${currentScore} 分` : '请选 1–5 张牌' }}
    </div>
    <div class="play-cards">
      <PokerCard
        v-for="card in selected"
        :key="card.id"
        :card="card"
        :disabled="true"
        class="preview-card"
      />
    </div>
    <div class="zone-hint">
      {{ selected.length ? '点击「出牌」计分，或「弃牌」换牌' : '选中 1–5 张牌后点击「出牌」' }}
    </div>

    <Transition name="flash">
      <div v-if="flashText" class="score-flash" :key="flashKey">{{ flashText }}</div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import PokerCard from './PokerCard.vue'

const props = defineProps({
  selected:     { type: Array,  required: true },
  currentHand:  { type: Object, default: null },
  currentScore: { type: Number, default: 0 },
  flashPts:     { type: Number, default: 0 },
})

const flashText = ref('')
const flashKey  = ref(0)

watch(() => props.flashPts, (pts) => {
  if (!pts) return
  flashText.value = `+${pts}`
  flashKey.value++
  setTimeout(() => { flashText.value = '' }, 1100)
})
</script>

<style scoped>
.play-zone {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,.15);
  border-bottom: 1px solid rgba(255,255,255,.06);
  position: relative;
  gap: 12px;
}
.hand-type-badge {
  background: rgba(232,104,42,.85);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  padding: 5px 18px;
  border-radius: 999px;
  letter-spacing: .5px;
  box-shadow: 0 2px 8px rgba(232,104,42,.4);
  min-height: 28px;
  display: flex;
  align-items: center;
}
.hand-type-badge.neutral {
  background: rgba(255,255,255,.1);
  color: rgba(255,255,255,.45);
  box-shadow: none;
}
.play-cards {
  display: flex;
  gap: 12px;
  align-items: center;
  min-height: 92px;
}
.zone-hint { font-size: 12px; color: rgba(255,255,255,.3); letter-spacing: .5px; }

.preview-card :deep(.poker-card) {
  width: 70px;
  height: 100px;
  cursor: default;
  pointer-events: none;
}
.preview-card :deep(.corner .rank) { font-size: 12px; }
.preview-card :deep(.corner .suit) { font-size: 10px; }
.preview-card :deep(.center-suit)  { font-size: 32px; }

.score-flash {
  position: absolute;
  top: 42%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: 'JetBrains Mono', monospace;
  font-size: 36px;
  font-weight: 700;
  color: var(--color-score);
  text-shadow: 0 0 24px rgba(93,214,122,.6), 0 2px 12px rgba(0,0,0,.6);
  pointer-events: none;
  animation: scoreUp 1.0s cubic-bezier(.22,1,.36,1) forwards;
  white-space: nowrap;
}
@keyframes scoreUp {
  0%   { opacity: 0; transform: translate(-50%, -30%) scale(0.6); }
  15%  { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
  35%  { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  80%  { opacity: 1; transform: translate(-50%, -50%); }
  100% { opacity: 0; transform: translate(-50%, -180%) scale(0.85); }
}
</style>
