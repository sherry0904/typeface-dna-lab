<template>
  <main class="relative min-h-screen bg-cream overflow-hidden font-sans flex items-center justify-center">
    
    <!-- Animated background letters -->
    <div v-for="(item, i) in letters" :key="i"
         class="absolute z-0"
         :class="isAnimating ? 'transition-all ease-[cubic-bezier(0.34,1.56,0.64,1)] duration-[1500ms]' : 'transition-none'"
         :style="{
            top: isAnimating ? '50%' : item.scattered.top,
            left: isAnimating ? `calc(50% + ${item.targetOffset}vw)` : item.scattered.left,
            transform: isAnimating ? 'translate(-50%, -50%) rotate(0deg)' : `translate(-50%, -50%) rotate(${item.scattered.rotate}deg)`,
            opacity: isAnimating ? 0.9 : item.scattered.opacity,
         }"
    >
      <div 
        class="breathing-bg-letter whitespace-nowrap font-extrabold"
        :class="isAnimating ? 'transition-all ease-[cubic-bezier(0.34,1.56,0.64,1)] duration-[1500ms]' : 'transition-none'"
        :style="{
          fontSize: isAnimating ? '8vw' : item.scattered.fontSize,
          color: item.scattered.color,
          animation: item.animation,
          mixBlendMode: 'multiply'
        }"
      >
        {{ item.char }}
      </div>
    </div>

    <!-- Interface Panel -->
    <div :class="['relative z-10 flex flex-col items-center gap-6 p-10 bg-cream/80 backdrop-blur-md rounded-3xl shadow-clay-panel transition-all duration-700 w-full max-w-sm', 
                  isAnimating ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100']">
      
      <div class="text-center">
        <p class="font-bold text-peach tracking-widest text-xs uppercase mb-2">Discover Your Typeface</p>
        <h1 class="text-3xl font-black text-charcoal mb-4">T-DNA Profiler</h1>
        <p class="text-charcoal/60 text-sm leading-relaxed font-medium">如果你是一種字型，會長什麼樣子？<br/>輸入代表你的英文字母，開始分析你的性格 DNA。</p>
      </div>

      <div class="w-full flex flex-col gap-4 mt-4">
        <input 
          v-model="inputChar"
          type="text" 
          maxlength="1"
          placeholder="A"
          @keydown.enter="startProfiling"
          class="w-full h-24 text-center text-6xl font-black text-charcoal bg-white rounded-2xl shadow-clay-pressed border-none focus:ring-4 focus:ring-babyblue focus:outline-none uppercase placeholder:text-charcoal/10 transition-all"
        />
        <p v-if="showError" class="text-peach text-xs text-center font-bold animate-pulse">請輸入一個英文字母 (A-Z)</p>

        <!-- Bouncy Start Button -->
        <button 
          @click="startProfiling"
          class="w-full py-4 mt-2 bg-babyblue rounded-2xl shadow-clay-btn text-charcoal font-extrabold text-lg tracking-wide 
                 transition-all duration-500 ease-bouncy hover:-translate-y-1 hover:shadow-clay-panel 
                 active:duration-150 active:translate-y-2 active:scale-95 active:shadow-clay-pressed active:bg-peach border border-white/60"
        >
          開始測驗 →
        </button>
      </div>

    </div>

  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFontStore } from '~/stores/fontStore'

// Colors from tailwind
const C = { peach: '#FFB89E', babyblue: '#A0D8EF', mint: '#B8E1B5', vanilla: '#FDF1B8' }

// Organic scattered layout with dramatic size variation & intentional edge cuts.
// 4 hero letters (16-22vw) at corners, 3 medium (11-13vw), 4 small accents (6-10vw).
// Right side uses diagonal zigzag to avoid column effect.
const letters = [
  // ★ HERO — corners, dramatic, ~1/10 edge cut is intentional
  { char: 'D', targetOffset: -30, animation: 'breathe-weight 12s infinite ease-in-out',          scattered: { top: '22%', left: '5%',  fontSize: '22vw', color: C.peach, opacity: 0.8, rotate: -15 } },
  { char: 'C', targetOffset: -6,  animation: 'breathe-width 14s infinite ease-in-out',           scattered: { top: '15%', left: '87%', fontSize: '20vw', color: C.peach, opacity: 0.7, rotate: -20 } },
  { char: 'y', targetOffset: -23, animation: 'breathe-width 15s infinite ease-in-out reverse',   scattered: { top: '58%', left: '4%',  fontSize: '16vw', color: C.babyblue, opacity: 0.7, rotate: 8 } },
  { char: 'm', targetOffset: 7,   animation: 'breathe-weight 11s infinite ease-in-out',          scattered: { top: '72%', left: '84%', fontSize: '16vw', color: C.mint, opacity: 0.5, rotate: -8 } },

  // ◆ MEDIUM — filling the gaps
  { char: 'a', targetOffset: -13, animation: 'breathe-weight 9s infinite ease-in-out',           scattered: { top: '8%',  left: '75%', fontSize: '12vw', color: C.vanilla, opacity: 0.85, rotate: 25 } },
  { char: 'e', targetOffset: 32,  animation: 'breathe-organic 20s infinite ease-in-out',         scattered: { top: '60%', left: '72%', fontSize: '13vw', color: C.mint, opacity: 0.6, rotate: -30 } },
  { char: 'w', targetOffset: 15,  animation: 'breathe-width 13s infinite ease-in-out',           scattered: { top: '68%', left: '15%', fontSize: '11vw', color: C.vanilla, opacity: 0.8, rotate: 25 } },

  // ● SMALL ACCENTS — texture & detail
  { char: 'n', targetOffset: -18, animation: 'breathe-organic 10s infinite ease-in-out',         scattered: { top: '5%',  left: '50%', fontSize: '10vw', color: C.mint, opacity: 0.8, rotate: 10 } },
  { char: 'o', targetOffset: 0,   animation: 'breathe-organic 18s infinite ease-in-out reverse', scattered: { top: '32%', left: '80%', fontSize: '7vw',  color: C.babyblue, opacity: 0.7, rotate: 15 } },
  { char: 'r', targetOffset: 27,  animation: 'breathe-weight 10s infinite ease-in-out reverse',  scattered: { top: '15%', left: '28%', fontSize: '9vw',  color: C.babyblue, opacity: 0.7, rotate: 10 } },
  { char: 'a', targetOffset: 22,  animation: 'breathe-organic 16s infinite ease-in-out',         scattered: { top: '65%', left: '22%', fontSize: '6vw',  color: C.peach, opacity: 0.7, rotate: -15 } },
]

const router = useRouter()
const fontStore = useFontStore()

const inputChar = ref('')
const isAnimating = ref(false)
const showError = ref(false)

const startProfiling = () => {
  // Validate input (must be exactly 1 English letter A-Z or a-z)
  if (!inputChar.value || !/^[A-Za-z]$/.test(inputChar.value)) {
    showError.value = true
    return
  }
  showError.value = false

  // Save to store, uppercase
  fontStore.setCharacter(inputChar.value.toUpperCase())

  // Trigger Gathering Animation
  isAnimating.value = true

  // Wait for 1.5s animation to complete + 0.5s pause, then navigate
  setTimeout(() => {
    router.push('/lab')
  }, 2000)
}
</script>
