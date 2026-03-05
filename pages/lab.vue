<template>
  <main class="relative min-h-screen h-screen bg-cream overflow-hidden font-sans flex flex-col">
    
    <!-- Top nav bar -->
    <header class="relative z-20 flex items-center justify-between px-8 py-4 shrink-0">
      <NuxtLink to="/" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        ← 首頁
      </NuxtLink>
      <span class="font-bold text-peach tracking-widest text-xs uppercase">T-DNA Profiler</span>
      <NuxtLink to="/insitu" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        分享卡 →
      </NuxtLink>
    </header>

    <!-- Main 2-column layout -->
    <div class="relative z-10 flex flex-1 overflow-hidden px-6 pb-6 gap-5">
      
      <!-- Left: Character Canvas (always 50%) -->
      <div class="w-1/2 relative rounded-3xl bg-white/60 backdrop-blur-sm shadow-clay-panel overflow-hidden transition-transform duration-500"
           :class="isBouncing ? 'scale-[1.02]' : 'scale-100'"
           :style="{ transitionTimingFunction: isBouncing ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'ease-out' }">
        <LabCanvas />
      </div>

      <!-- Right: Quiz / Decoding / Results (50%) -->
      <div class="w-1/2 relative overflow-hidden">

        <!-- Phase 1: Quiz Questions -->
        <Transition name="panel-out">
          <div v-if="phase === 'quiz'" class="absolute inset-0" :key="'quiz'">
            <LabControls 
              @question-answered="onQuestionAnswered" 
              @quiz-complete="onQuizComplete"
            />
          </div>
        </Transition>

        <!-- Phase 2: Decoding Ceremony -->
        <Transition name="decode-in">
          <div v-if="phase === 'decoding'" class="absolute inset-0 flex items-center justify-center" :key="'decoding'">
            <div class="flex flex-col items-center gap-8">
              <!-- Spinning DNA codes -->
              <div class="flex gap-3">
                <div v-for="(slot, i) in decodingSlots" :key="i"
                     class="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-clay-btn transition-all duration-300"
                     :style="{ backgroundColor: slotColors[i], opacity: slot.resolved ? 1 : 0.4, transform: slot.resolved ? 'scale(1) rotateY(0deg)' : 'scale(0.8) rotateY(180deg)' }">
                  <span :class="slot.resolved ? '' : 'animate-pulse'">{{ slot.char }}</span>
                </div>
              </div>
              
              <!-- Decoding text -->
              <div class="text-center">
                <p class="text-sm font-mono font-bold tracking-widest text-charcoal/40 animate-pulse">
                  {{ decodingText }}
                </p>
              </div>
            </div>
          </div>
        </Transition>

        <!-- Phase 3: Results Report -->
        <Transition name="results-in">
          <div v-if="phase === 'results'" class="absolute inset-0" :key="'results'">
            <ClientOnly>
              <LabStats @restart="onRestart" />
            </ClientOnly>
          </div>
        </Transition>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFontStore } from '~/stores/fontStore'

useHead({
  title: 'T-DNA Profiler — Typeface DNA Lab',
})

const fontStore = useFontStore()

type Phase = 'quiz' | 'decoding' | 'results'
const phase = ref<Phase>('quiz')
const isBouncing = ref(false)

const slotColors = ['#FFAE9D', '#A3D2FA', '#A0E8AF', '#FFD966']

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])

// Decoding ceremony state
const decodingSlots = ref([
  { char: '?', resolved: false },
  { char: '?', resolved: false },
  { char: '?', resolved: false },
  { char: '?', resolved: false },
])
const decodingText = ref('[ 正在解碼你的 T-DNA... ]')

function onQuestionAnswered() {
  isBouncing.value = true
  setTimeout(() => { isBouncing.value = false }, 500)
}

function onQuizComplete() {
  // Trigger bounceFirst
  isBouncing.value = true
  setTimeout(() => { isBouncing.value = false }, 600)

  // Start decoding ceremony
  phase.value = 'decoding'
  
  // Reset decoding state
  decodingSlots.value = [
    { char: '?', resolved: false },
    { char: '?', resolved: false },
    { char: '?', resolved: false },
    { char: '?', resolved: false },
  ]
  decodingText.value = '[ 正在解碼你的 T-DNA... ]'

  // Scramble effect — rapid random letters before resolving
  const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let scrambleInterval: ReturnType<typeof setInterval>
  
  scrambleInterval = setInterval(() => {
    decodingSlots.value = decodingSlots.value.map((slot, i) => {
      if (slot.resolved) return slot
      return { ...slot, char: scrambleChars[Math.floor(Math.random() * 26)] }
    })
  }, 80)

  // Resolve each slot one by one
  const codes = tDNACodes.value
  const resolveDelay = [600, 1200, 1800, 2400]
  
  resolveDelay.forEach((delay, i) => {
    setTimeout(() => {
      decodingSlots.value[i] = { char: codes[i], resolved: true }
      if (i === 1) decodingText.value = '[ 分析人格維度中... ]'
      if (i === 2) decodingText.value = '[ 即將解鎖完成... ]'
      if (i === 3) {
        decodingText.value = '[ T-DNA 解碼完成！ ]'
        clearInterval(scrambleInterval)
      }
    }, delay)
  })

  // Show results after ceremony completes
  setTimeout(() => {
    phase.value = 'results'
  }, 3200)
}

function onRestart() {
  phase.value = 'quiz'
  fontStore.setWeight(550)
  fontStore.setWidth(88)
  fontStore.setSlant(-5)
  fontStore.setOpticalSize(76)
}
</script>

<style scoped>
/* Quiz panel exits */
.panel-out-leave-active {
  transition: all 0.5s ease-in;
}
.panel-out-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
}

/* Decoding panel enters/exits */
.decode-in-enter-active {
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.decode-in-enter-from {
  opacity: 0;
  transform: scale(0.8);
}
.decode-in-leave-active {
  transition: all 0.5s ease-in;
}
.decode-in-leave-to {
  opacity: 0;
  transform: scale(1.1);
}

/* Results panel enters with ceremony */
.results-in-enter-active {
  transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.results-in-enter-from {
  opacity: 0;
  transform: translateY(40px) scale(0.9);
}
</style>
