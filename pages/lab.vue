<template>
  <main class="relative min-h-screen bg-cream overflow-hidden font-sans flex flex-col">
    
    <!-- Top nav bar — pastel style -->
    <header class="relative z-20 flex items-center justify-between px-8 py-4 shrink-0">
      <NuxtLink to="/" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        ← 首頁
      </NuxtLink>
      <span class="font-bold text-peach tracking-widest text-xs uppercase">T-DNA Profiler</span>
      <NuxtLink to="/insitu" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        分享卡 →
      </NuxtLink>
    </header>

    <!-- Main 3-column layout -->
    <div class="relative z-10 flex flex-1 overflow-hidden px-6 pb-6 gap-5">
      
      <!-- Left: T-DNA Report Panel -->
      <div class="flex items-start pt-2 shrink-0">
        <ClientOnly>
          <LabStats :answered-count="answeredCount" />
        </ClientOnly>
      </div>

      <!-- Centre: Character Canvas with bounce effect -->
      <div class="flex-1 relative rounded-3xl bg-white/60 backdrop-blur-sm shadow-clay-panel overflow-hidden transition-transform duration-500"
           :class="isBouncing ? 'scale-[1.03]' : 'scale-100'"
           :style="{ transitionTimingFunction: isBouncing ? 'cubic-bezier(0.34, 1.56, 0.64, 1)' : 'ease-out' }">
        <LabCanvas />
      </div>

      <!-- Right: Personality Question Sliders -->
      <LabControls 
        @question-answered="onQuestionAnswered" 
        @quiz-complete="onQuizComplete"
      />
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

useHead({
  title: 'T-DNA Profiler — Typeface DNA Lab',
})

const answeredCount = ref(0)
const isBouncing = ref(false)

function onQuestionAnswered() {
  answeredCount.value++
  
  // Trigger character bounce
  isBouncing.value = true
  setTimeout(() => {
    isBouncing.value = false
  }, 500)
}

function onQuizComplete() {
  // Extra dramatic bounce for final reveal
  isBouncing.value = true
  setTimeout(() => {
    isBouncing.value = false
  }, 800)
}
</script>
