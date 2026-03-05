<template>
  <aside class="flex flex-col gap-5 p-6 bg-cream/80 backdrop-blur-md rounded-3xl shadow-clay-panel h-full w-[340px] shrink-0 overflow-hidden">
    
    <!-- Header -->
    <div class="text-center">
      <h2 class="text-xl font-black text-charcoal tracking-tight">T-DNA 測驗</h2>
    </div>

    <!-- Progress Dots -->
    <div class="flex justify-center gap-3">
      <div v-for="(q, i) in questions" :key="i"
           class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-black transition-all duration-500"
           :class="getDotClass(i)"
           :style="getDotStyle(i)">
        {{ i < currentStep ? '✓' : i + 1 }}
      </div>
    </div>

    <!-- Question Area (single question with transitions) -->
    <div class="flex-1 flex flex-col justify-center relative overflow-hidden">
      
      <!-- Quiz phase: show one question at a time -->
      <TransitionGroup name="slide" tag="div" class="relative">
        <div v-if="!isComplete && currentStep < questions.length"
             :key="'q-' + currentStep"
             class="flex flex-col gap-4 p-5 rounded-2xl bg-white/70 shadow-clay-btn">
          
          <!-- Question text -->
          <p class="text-base font-bold text-charcoal leading-relaxed">{{ currentQ.text }}</p>

          <!-- Slider labels -->
          <div class="flex justify-between text-xs font-bold px-1 text-charcoal/70">
            <span>{{ currentQ.leftLabel }}</span>
            <span>{{ currentQ.rightLabel }}</span>
          </div>

          <!-- Clay slider -->
          <input
            type="range"
            :min="currentQ.min"
            :max="currentQ.max"
            :step="currentQ.step"
            :value="currentQ.getValue()"
            @input="handleSliderInput(Number(($event.target as HTMLInputElement).value))"
            class="clay-slider w-full"
            :style="{ '--slider-color': currentQ.color }"
          />

          <!-- Instruction / current code -->
          <div class="text-center">
            <p v-if="!hasInteracted" class="text-sm text-charcoal/40 font-bold animate-pulse">
              ← 拖動滑桿來選擇 →
            </p>
            <span v-else class="text-sm font-bold tracking-wider"
                  :style="{ color: currentQ.color }">
              {{ currentQ.getCode() }}
            </span>
          </div>

          <!-- Next button -->
          <button 
            @click="goNext"
            :disabled="!hasInteracted"
            class="w-full py-3.5 rounded-2xl font-extrabold text-base tracking-wider text-white
                   transition-all duration-500 ease-bouncy
                   disabled:opacity-25 disabled:translate-y-0 disabled:cursor-not-allowed
                   hover:-translate-y-1 hover:shadow-clay-panel 
                   active:translate-y-1 active:scale-95 active:shadow-clay-pressed"
            :style="{ backgroundColor: hasInteracted ? currentQ.color : '#ccc' }">
            {{ currentStep < questions.length - 1 ? '下一題 →' : '✨ 揭曉結果！' }}
          </button>
        </div>
      </TransitionGroup>

      <!-- Complete phase -->
      <Transition name="reveal">
        <div v-if="isComplete" class="flex flex-col items-center gap-5 text-center">
          <p class="text-xs font-bold text-charcoal/40 uppercase tracking-widest">測驗完成！</p>
          
          <!-- T-DNA Code -->
          <div class="flex gap-2">
            <span v-for="(code, i) in tDNACodes" :key="i"
                  class="w-14 h-14 rounded-xl flex items-center justify-center text-2xl font-black text-white shadow-clay-btn"
                  :style="{ 
                    backgroundColor: questions[i].color, 
                    animation: `bounceIn 0.5s ${i * 0.15}s both cubic-bezier(0.34, 1.56, 0.64, 1)` 
                  }">
              {{ code }}
            </span>
          </div>

          <!-- Personality title -->
          <div class="mt-1">
            <p class="text-2xl font-black text-charcoal">{{ profile.title }}</p>
            <p class="text-sm text-charcoal/50 mt-1 font-bold">你的字體人格已解鎖 🎉</p>
          </div>

          <!-- Restart -->
          <button @click="restart"
            class="px-6 py-2.5 rounded-full bg-charcoal/10 text-charcoal/60 text-sm font-bold tracking-wider
                   hover:bg-charcoal/20 transition-all">
            🔄 重新測驗
          </button>
        </div>
      </Transition>
    </div>

    <!-- Bottom T-DNA Preview (during quiz) -->
    <div v-if="!isComplete" class="pt-3 border-t border-charcoal/10">
      <div class="flex justify-center gap-2">
        <span v-for="(code, i) in tDNACodes" :key="i"
              class="w-10 h-10 rounded-lg flex items-center justify-center text-base font-black transition-all duration-500"
              :class="i < currentStep ? 'text-white shadow-clay-btn scale-100' : 'text-charcoal/20 bg-charcoal/5 scale-90'"
              :style="i < currentStep ? { backgroundColor: questions[i].color } : {}">
          {{ i < currentStep ? code : '?' }}
        </span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()
const emit = defineEmits<{
  (e: 'questionAnswered'): void
  (e: 'quizComplete'): void
}>()

const currentStep = ref(0)
const hasInteracted = ref(false)
const isComplete = ref(false)

// Midpoint values for each axis (slider resets here on each new question)
const midpoints = [
  { setValue: (store: typeof fontStore) => store.setWeight(550) },
  { setValue: (store: typeof fontStore) => store.setWidth(88) },
  { setValue: (store: typeof fontStore) => store.setSlant(-5) },
  { setValue: (store: typeof fontStore) => store.setOpticalSize(76) },
]

const questions = [
  {
    text: '每次在群組裡發言，你的存在感通常是？',
    leftLabel: '默默已讀，像空氣般輕柔',
    rightLabel: '開口就鎮住全場！',
    color: '#FFAE9D',
    min: 100, max: 1000, step: 1,
    getValue: () => fontStore.weight,
    setValue: (v: number) => fontStore.setWeight(v),
    getCode: () => fontStore.weight > 550 ? 'B（Bold・重磅）' : 'L（Light・輕柔）',
  },
  {
    text: '遇到滿屋子不熟的人，你的物理結界有多寬？',
    leftLabel: '縮進角落，極度內斂',
    rightLabel: '毫無邊界，四處亂聊',
    color: '#A3D2FA',
    min: 25, max: 151, step: 1,
    getValue: () => fontStore.width,
    setValue: (v: number) => fontStore.setWidth(v),
    getCode: () => fontStore.width > 88 ? 'E（Expanded・外放）' : 'C（Condensed・內斂）',
  },
  {
    text: '腦袋冒出一個荒謬點子時，你的身體傾角？',
    leftLabel: '垂直站好，先算一下 KPI',
    rightLabel: '身體比大腦快，往前暴衝',
    color: '#A0E8AF',
    min: -10, max: 0, step: 0.1,
    getValue: () => fontStore.slant,
    setValue: (v: number) => fontStore.setSlant(v),
    getCode: () => fontStore.slant < -5 ? 'I（Italic・衝動）' : 'R（Regular・理智）',
  },
  {
    text: '當別人犯傻時，你給出的評論解析度？',
    leftLabel: '留點面子，圓滑好人',
    rightLabel: '銳利高畫質，一針見血',
    color: '#FFD966',
    min: 8, max: 144, step: 1,
    getValue: () => fontStore.opticalSize,
    setValue: (v: number) => fontStore.setOpticalSize(v),
    getCode: () => fontStore.opticalSize > 76 ? 'D（Display・張揚）' : 'T（Text・實用）',
  },
]

const currentQ = computed(() => questions[currentStep.value])

// Initialize first question to midpoint
midpoints[0].setValue(fontStore)

function handleSliderInput(value: number) {
  currentQ.value.setValue(value)
  hasInteracted.value = true
}

function goNext() {
  if (!hasInteracted.value) return
  
  emit('questionAnswered')
  
  if (currentStep.value < questions.length - 1) {
    currentStep.value++
    hasInteracted.value = false
    // Reset new question's axis to midpoint
    midpoints[currentStep.value].setValue(fontStore)
  } else {
    isComplete.value = true
    emit('quizComplete')
  }
}

function restart() {
  currentStep.value = 0
  hasInteracted.value = false
  isComplete.value = false
  // Reset all axes to midpoints
  midpoints.forEach(m => m.setValue(fontStore))
}

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])

const profiles: Record<string, { title: string }> = {
  'LCRT': { title: '角落生物保護協會' }, 'LCRD': { title: '毒舌小透明' },
  'LCIT': { title: '隨風搖曳的小草' }, 'LCID': { title: '焦慮的鍵盤俠' },
  'LERT': { title: '隨和的背景音' }, 'LERD': { title: '裝熟的觀察家' },
  'LEIT': { title: '無害的派對動物' }, 'LEID': { title: '高調的空殼' },
  'BCRT': { title: '無聲的壓迫感' }, 'BCRD': { title: '冷酷霸道總裁' },
  'BCIT': { title: '悶葫蘆野馬' }, 'BCID': { title: '致命狙擊手' },
  'BERT': { title: '溫暖的神木' }, 'BERD': { title: '權威演說家' },
  'BEIT': { title: '爽朗的破冰船' }, 'BEID': { title: '毀滅系自走砲' },
}

const profile = computed(() => {
  const code = tDNACodes.value.join('')
  return profiles[code] || { title: '分析中...' }
})

function getDotClass(i: number) {
  if (i < currentStep.value) return 'text-white scale-100'
  if (i === currentStep.value && !isComplete.value) return 'text-white scale-110 animate-pulse'
  if (isComplete.value) return 'text-white scale-100'
  return 'text-charcoal/30 bg-charcoal/5 scale-90'
}

function getDotStyle(i: number) {
  if (i < currentStep.value || isComplete.value) {
    return { backgroundColor: questions[i].color, boxShadow: `0 4px 12px ${questions[i].color}40` }
  }
  if (i === currentStep.value && !isComplete.value) {
    return { backgroundColor: questions[i].color, boxShadow: `0 4px 16px ${questions[i].color}60` }
  }
  return {}
}
</script>

<style scoped>
.slide-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.slide-leave-active {
  transition: all 0.3s ease-in;
  position: absolute;
  width: 100%;
}
.slide-enter-from {
  opacity: 0;
  transform: translateX(60px) scale(0.95);
}
.slide-leave-to {
  opacity: 0;
  transform: translateX(-60px) scale(0.95);
}

.reveal-enter-active {
  transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.reveal-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.9);
}

@keyframes bounceIn {
  0% { opacity: 0; transform: scale(0.3) translateY(20px); }
  60% { opacity: 1; transform: scale(1.1) translateY(-5px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

.clay-slider {
  -webkit-appearance: none;
  appearance: none;
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(145deg, #e8e3db, #ffffff);
  box-shadow: inset 2px 2px 4px #d9d4cc, inset -2px -2px 4px #ffffff;
  outline: none;
  cursor: pointer;
}

.clay-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--slider-color, #FFAE9D);
  box-shadow: 3px 3px 6px rgba(0,0,0,0.15), -2px -2px 4px rgba(255,255,255,0.8);
  border: 3px solid white;
  cursor: grab;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.clay-slider::-webkit-slider-thumb:active {
  cursor: grabbing;
  transform: scale(0.85) translateY(2px);
}

.clay-slider::-moz-range-thumb {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--slider-color, #FFAE9D);
  box-shadow: 3px 3px 6px rgba(0,0,0,0.15), -2px -2px 4px rgba(255,255,255,0.8);
  border: 3px solid white;
  cursor: grab;
}
</style>
