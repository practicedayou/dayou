<template>
  <div class="game-viewport">
    <GameHUD
      :target="TARGET"
      :score="state.score"
      :hands-left="state.handsLeft"
      :discards-left="state.discardsLeft"
    />

    <PlayZone
      :selected="state.selected"
      :current-hand="currentHand"
      :current-score="currentScore"
      :flash-pts="flashPts"
    />

    <HandZone
      :hand="state.hand"
      :selected="state.selected"
      :is-max-selected="isMaxSelected"
      @toggle="toggleSelect"
    />

    <ActionBar
      :has-sel="state.selected.length > 0"
      :is-playing="state.status === 'playing'"
      :hands-left="state.handsLeft"
      :discards-left="state.discardsLeft"
      @play="onPlay"
      @discard="onDiscard"
      @restart="newGame"
    />

    <GameModal
      :status="state.status"
      :score="state.score"
      :target="TARGET"
      @restart="newGame"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGame, TARGET } from './composables/useGame.js'
import GameHUD   from './components/GameHUD.vue'
import PlayZone  from './components/PlayZone.vue'
import HandZone  from './components/HandZone.vue'
import ActionBar from './components/ActionBar.vue'
import GameModal from './components/GameModal.vue'

const { state, currentHand, currentScore, isMaxSelected, newGame, toggleSelect, playHand, discardHand } = useGame()

const flashPts = ref(0)

function onPlay() {
  const pts = playHand()
  if (pts) {
    flashPts.value = 0
    // next tick so PlayZone watcher fires even on repeated plays
    setTimeout(() => { flashPts.value = pts }, 0)
  }
}

function onDiscard() {
  discardHand()
}

onMounted(newGame)
</script>

<style scoped>
.game-viewport {
  width: 1080px;
  height: 640px;
  background: var(--color-table);
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 12px 48px rgba(0,0,0,.55);
  position: relative;
  background-image:
    radial-gradient(ellipse at 50% 100%, rgba(0,0,0,.25) 0%, transparent 70%),
    repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,.012) 20px, rgba(255,255,255,.012) 21px);
}
</style>
