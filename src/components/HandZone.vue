<template>
  <div class="hand-zone">
    <div class="hand-zone-label">手牌 · {{ hand.length }} 张</div>
    <TransitionGroup name="card" tag="div" class="hand-cards">
      <PokerCard
        v-for="card in hand"
        :key="card.id"
        :card="card"
        :selected="selectedIds.has(card.id)"
        :disabled="!selectedIds.has(card.id) && isMaxSelected"
        :style="{ '--i': card.dealOrder ?? 0 }"
        @click="$emit('toggle', card.id)"
      />
    </TransitionGroup>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PokerCard from './PokerCard.vue'

const props = defineProps({
  hand:          { type: Array,   required: true },
  selected:      { type: Array,   required: true },
  isMaxSelected: { type: Boolean, default: false },
})

defineEmits(['toggle'])

const selectedIds = computed(() => new Set(props.selected.map(c => c.id)))
</script>

<style scoped>
.hand-zone {
  padding: 16px 24px 12px;
  background: rgba(0,0,0,.2);
  border-top: 1px solid rgba(255,255,255,.06);
  flex-shrink: 0;
}
.hand-zone-label {
  font-size: 10px;
  color: rgba(255,255,255,.4);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.hand-cards {
  display: flex;
  gap: 10px;
  justify-content: center;
  min-height: 130px;
  align-items: flex-end;
}

/* ── 发牌：从牌堆位置（右上）依次飞入 ── */
.card-enter-active {
  animation: dealIn 300ms cubic-bezier(.34, 1.45, .64, 1) both;
  animation-delay: calc(var(--i) * 45ms);
}

/* ── 出牌/弃牌：向上弹出消失 ── */
.card-leave-active {
  animation: playOut 200ms ease-in both;
}

/* ── FLIP 位移过渡（其他牌自动补位） ── */
.card-move {
  transition: transform 240ms cubic-bezier(.34, 1.2, .64, 1);
}

@keyframes dealIn {
  from {
    opacity: 0;
    transform: translate(340px, -220px) rotate(20deg) scale(0.45);
  }
  to {
    opacity: 1;
    transform: translate(0, 0) rotate(0deg) scale(1);
  }
}

@keyframes playOut {
  0%   { opacity: 1; transform: translateY(0)     scale(1);    }
  40%  { opacity: 1; transform: translateY(-30px)  scale(1.05); }
  100% { opacity: 0; transform: translateY(-110px) scale(0.7);  }
}
</style>
