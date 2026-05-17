<template>
  <div class="hand-zone">
    <div class="hand-zone-label">手牌 · {{ hand.length }} 张</div>
    <div class="hand-cards">
      <PokerCard
        v-for="card in hand"
        :key="card.id"
        :card="card"
        :selected="selectedIds.has(card.id)"
        :disabled="!selectedIds.has(card.id) && isMaxSelected"
        @click="$emit('toggle', card.id)"
      />
    </div>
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
.hand-cards { display: flex; gap: 10px; justify-content: center; }
</style>
