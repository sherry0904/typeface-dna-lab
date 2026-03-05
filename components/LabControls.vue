<template>
  <div class="flex flex-col h-full bg-cream/80 backdrop-blur-md rounded-3xl shadow-clay-panel p-8 overflow-hidden">
    
    <!-- Header + Progress -->
    <div class="text-center mb-4">
      <h2 class="text-2xl font-black text-charcoal tracking-tight mb-4">T-DNA 測驗</h2>
      
      <!-- Progress Dots -->
      <div class="flex justify-center gap-3">
        <div v-for="(q, i) in questions" :key="i"
             class="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black transition-all duration-500"
             :class="getDotClass(i)"
             :style="getDotStyle(i)">
          {{ i < currentStep ? '✓' : i + 1 }}
        </div>
      </div>
    </div>

    <!-- Question Area -->
    <div class="flex-1 flex flex-col justify-center relative overflow-hidden">
      <TransitionGroup name="slide" tag="div" class="relative">
        <div v-if="currentStep < questions.length"
             :key="'q-' + currentStep"
             class="flex flex-col gap-5 p-6 rounded-2xl bg-white/70 shadow-clay-btn">
          
          <!-- Question text -->
          <p class="text-lg font-bold text-charcoal leading-relaxed">{{ currentQ.text }}</p>

          <!-- Slider area -->
          <div class="flex flex-col gap-2">
            <div class="flex justify-between text-xs font-bold text-charcoal/60 whitespace-nowrap">
              <span>{{ currentQ.leftLabel }}</span>
              <span>{{ currentQ.rightLabel }}</span>
            </div>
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
          </div>

          <!-- Instruction / current code -->
          <div class="text-center">
            <p v-if="!hasInteracted" class="text-sm text-charcoal/40 font-bold animate-pulse">
              ← 拖動滑桿來作答 →
            </p>
            <span v-else class="text-base font-black tracking-wider"
                  :style="{ color: currentQ.color }">
              {{ currentQ.getCode() }}
            </span>
          </div>

          <!-- Next button -->
          <button 
            @click="goNext"
            :disabled="!hasInteracted"
            class="w-full py-4 rounded-2xl font-extrabold text-base tracking-wider text-white shadow-clay-btn
                   transition-all duration-500 ease-bouncy
                   disabled:opacity-25 disabled:cursor-not-allowed
                   hover:-translate-y-1 hover:shadow-clay-panel 
                   active:translate-y-1 active:scale-95 active:shadow-clay-pressed"
            :style="{ backgroundColor: hasInteracted ? currentQ.color : '#ccc' }">
            {{ currentStep < questions.length - 1 ? '下一題 →' : '✨ 揭曉結果！' }}
          </button>
        </div>
      </TransitionGroup>
    </div>

    <!-- Bottom T-DNA Preview -->
    <div class="pt-4 border-t border-charcoal/10 mt-4">
      <p class="text-[10px] font-bold text-charcoal/30 uppercase tracking-widest text-center mb-2">解鎖進度</p>
      <div class="flex justify-center gap-2">
        <span v-for="(code, i) in tDNACodes" :key="i"
              class="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black transition-all duration-500"
              :class="i < currentStep ? 'text-white shadow-clay-btn scale-100' : 'text-charcoal/20 bg-charcoal/5 scale-90'"
              :style="i < currentStep ? { backgroundColor: questions[i]?.color } : {}">
          {{ i < currentStep ? code : '?' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()
const emit = defineEmits<{
  (e: 'questionAnswered'): void
  (e: 'quizComplete'): void
}>()

const currentStep = ref(0)
const hasInteracted = ref(false)

// Midpoint values for each axis
const midpoints = [
  { setValue: (store: typeof fontStore) => store.setWeight(550) },
  { setValue: (store: typeof fontStore) => store.setWidth(88) },
  { setValue: (store: typeof fontStore) => store.setSlant(-5) },
  { setValue: (store: typeof fontStore) => store.setOpticalSize(76) },
]

// Question banks — 4 variants per axis, randomly picked each run
const questionBanks = [
  // Axis 0: Weight (Bold vs Light)
  {
    color: '#FFAE9D',
    min: 100, max: 1000, step: 1,
    getValue: () => fontStore.weight,
    setValue: (v: number) => fontStore.setWeight(v),
    getCode: () => fontStore.weight > 550 ? 'B（Bold・重磅）' : 'L（Light・輕柔）',
    variants: [
      { text: '每次在群組裡發言，你的存在感通常是？', leftLabel: '默默已讀 像空氣般輕柔', rightLabel: '開口就鎮住全場！' },
      { text: '走進一間擠滿人的電梯，你的氣場是？', leftLabel: '自動隱形 融入空氣', rightLabel: '所有人下意識讓位' },
      { text: '朋友圈發文時，你的風格比較像？', leftLabel: '低調碎語 夾個表情', rightLabel: '重磅宣言 配長圖' },
      { text: '你在會議上的發言音量接近？', leftLabel: '幾乎是氣音 怕被聽見', rightLabel: '不用麥克風 全場都聽到' },
    ],
  },
  // Axis 1: Width (Expanded vs Condensed)
  {
    color: '#A3D2FA',
    min: 25, max: 151, step: 1,
    getValue: () => fontStore.width,
    setValue: (v: number) => fontStore.setWidth(v),
    getCode: () => fontStore.width > 88 ? 'E（Expanded・外放）' : 'C（Condensed・內斂）',
    variants: [
      { text: '遇到滿屋子不熟的人，你的物理結界有多寬？', leftLabel: '縮進角落 極度內斂', rightLabel: '毫無邊界 四處亂聊' },
      { text: '出遊時你會怎麼安排行程？', leftLabel: '只跟親密好友 小圈移動', rightLabel: '廣發邀約 越多人越好' },
      { text: '你的社群帳號好友數量大概是？', leftLabel: '精挑細選 只有至交', rightLabel: '來者不拒 多多益善' },
      { text: '搬到新城市，一個月後你的朋友數量？', leftLabel: '零 我還在跟自己說話', rightLabel: '已經組了好幾個群' },
    ],
  },
  // Axis 2: Slant (Italic vs Regular)
  {
    color: '#A0E8AF',
    min: -10, max: 0, step: 0.1,
    getValue: () => fontStore.slant,
    setValue: (v: number) => fontStore.setSlant(v),
    getCode: () => fontStore.slant < -5 ? 'I（Italic・衝動）' : 'R（Regular・理智）',
    variants: [
      { text: '腦袋冒出一個荒謬點子時，你的身體傾角？', leftLabel: '身體比大腦快 往前暴衝', rightLabel: '垂直站好 先算 KPI' },
      { text: '特價最後一天，你會怎麼做？', leftLabel: '手滑下單 明天再說', rightLabel: '打開試算表 冷靜分析' },
      { text: '看到有人在吵架，你傾向？', leftLabel: '衝進去 先選邊再說', rightLabel: '理性旁觀 分析因果' },
      { text: '半夜三點突然想吃鹹酥雞，你會？', leftLabel: '穿拖鞋就衝出門', rightLabel: '克制到天亮 維持紀律' },
    ],
  },
  // Axis 3: Optical Size (Display vs Text)
  {
    color: '#FFD966',
    min: 8, max: 144, step: 1,
    getValue: () => fontStore.opticalSize,
    setValue: (v: number) => fontStore.setOpticalSize(v),
    getCode: () => fontStore.opticalSize > 76 ? 'D（Display・張揚）' : 'T（Text・實用）',
    variants: [
      { text: '當別人犯傻時，你給出的評論解析度？', leftLabel: '留點面子 圓滑好人', rightLabel: '銳利高畫質 一針見血' },
      { text: '朋友試穿一件很醜的衣服問你好不好看，你？', leftLabel: '很好看啊～ 笑著鼓勵', rightLabel: '直接說 換一件吧拜託' },
      { text: '開會時老闆的方案明顯有漏洞，你會？', leftLabel: '委婉私下提 維持和氣', rightLabel: '直接舉手 當場指出' },
      { text: '如果你的人生是一本書的字型，你會是？', leftLabel: '溫和圓潤的內文體', rightLabel: '鋒芒畢露的標題體' },
    ],
  },
]

function pickRandomVariants() {
  return questionBanks.map(bank => {
    const variant = bank.variants[Math.floor(Math.random() * bank.variants.length)]
    return {
      text: variant.text,
      leftLabel: variant.leftLabel,
      rightLabel: variant.rightLabel,
      color: bank.color,
      min: bank.min,
      max: bank.max,
      step: bank.step,
      getValue: bank.getValue,
      setValue: bank.setValue,
      getCode: bank.getCode,
    }
  })
}

const questions = ref(pickRandomVariants())

// Init first question to midpoint
midpoints[0].setValue(fontStore)

const currentQ = computed(() => questions.value[currentStep.value])

function handleSliderInput(value: number) {
  currentQ.value.setValue(value)
  hasInteracted.value = true
}

function goNext() {
  if (!hasInteracted.value) return
  
  emit('questionAnswered')
  
  if (currentStep.value < questions.value.length - 1) {
    currentStep.value++
    hasInteracted.value = false
    midpoints[currentStep.value].setValue(fontStore)
  } else {
    emit('quizComplete')
  }
}

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])

function getDotClass(i: number) {
  if (i < currentStep.value) return 'text-white scale-100'
  if (i === currentStep.value) return 'text-white scale-110 animate-pulse'
  return 'text-charcoal/30 bg-charcoal/5 scale-90'
}

function getDotStyle(i: number) {
  if (i < currentStep.value) {
    return { backgroundColor: questions.value[i].color, boxShadow: `0 4px 12px ${questions.value[i].color}40` }
  }
  if (i === currentStep.value) {
    return { backgroundColor: questions.value[i].color, boxShadow: `0 4px 16px ${questions.value[i].color}60` }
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
