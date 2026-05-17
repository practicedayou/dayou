<template>
  <div class="action-bar">
    <button
      class="btn btn-play"
      :disabled="!hasSel || !isPlaying || handsLeft === 0"
      @click="$emit('play')"
    >出牌</button>
    <button
      class="btn btn-discard"
      :disabled="!hasSel || !isPlaying || discardsLeft === 0"
      @click="$emit('discard')"
    >弃牌</button>
    <button class="btn btn-restart" @click="$emit('restart')">重新开始</button>
  </div>
</template>

<script setup>
defineProps({
  hasSel:       { type: Boolean, required: true },
  isPlaying:    { type: Boolean, required: true },
  handsLeft:    { type: Number,  required: true },
  discardsLeft: { type: Number,  required: true },
})

defineEmits(['play', 'discard', 'restart'])
</script>

<style scoped>
.action-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
  padding: 14px 24px;
  background: rgba(0,0,0,.3);
  border-top: 1px solid rgba(255,255,255,.06);
  flex-shrink: 0;
}
</style>
