<template>
  <Transition name="modal">
    <div v-if="status !== 'playing'" class="modal-overlay">
      <div class="modal" :class="isWin ? 'win' : 'lose'">
        <div class="modal-title">{{ isWin ? '胜利！' : '失败' }}</div>
        <div class="modal-score">得分 {{ score }} / {{ target }}</div>
        <button
          class="btn btn-play"
          style="margin-top:12px;font-size:15px;padding:12px 36px"
          @click="$emit('restart')"
        >重新开始</button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
  score:  { type: Number, required: true },
  target: { type: Number, required: true },
})

defineEmits(['restart'])

const isWin = computed(() => props.status === 'win')
</script>

<style scoped>
.modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,.72);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  border-radius: 16px;
}
.modal {
  border-radius: var(--radius-card);
  padding: 40px 56px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}
.modal.win  { background: #0d0d0d; border: 2px solid var(--color-gold);    box-shadow: 0 0 48px rgba(212,160,23,.25); }
.modal.lose { background: #0d0d0d; border: 2px solid var(--color-discard); box-shadow: 0 0 48px rgba(168,50,50,.2); }
.modal-title { font-size: 30px; font-weight: 700; }
.modal.win  .modal-title { color: var(--color-gold); }
.modal.lose .modal-title { color: #e06060; }
.modal-score {
  font-family: 'JetBrains Mono', monospace;
  font-size: 15px;
  color: rgba(255,255,255,.65);
}

.modal-enter-active, .modal-leave-active { transition: opacity 200ms ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
