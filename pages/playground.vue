<template>
  <main class="relative min-h-screen h-screen bg-cream overflow-hidden font-sans flex flex-col">

    <!-- Top nav -->
    <header class="relative z-20 flex items-center justify-between px-8 py-4 shrink-0">
      <NuxtLink to="/lab" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        ← T-DNA 測驗
      </NuxtLink>
      <span class="font-bold text-peach tracking-widest text-xs uppercase">Variable Font Playground</span>
      <NuxtLink to="/insitu" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        分享卡 →
      </NuxtLink>
    </header>

    <!-- Main 2-column layout -->
    <div class="flex-1 flex overflow-hidden px-6 pb-6 gap-5">

      <!-- Left: Live Preview (flex, takes remaining space) -->
      <div class="flex-1 min-w-0 rounded-3xl bg-white/60 backdrop-blur-sm shadow-clay-panel overflow-hidden flex flex-col relative">

        <!-- Preview area -->
        <div class="flex-1 flex items-center justify-center p-8 relative overflow-hidden">
          <!-- Background grid -->
          <div class="absolute inset-0 opacity-[0.03]"
               style="background-image: repeating-linear-gradient(0deg, #000 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #000 0px, transparent 1px, transparent 40px);">
          </div>

          <!-- The rendered text (centered both ways) -->
          <p class="relative z-10 break-words text-center max-w-full transition-all duration-150 ease-out select-all"
             :style="{
               fontVariationSettings: liveVariation,
               fontSize: `${displayFontSize}px`,
               color: '#333',
               lineHeight: 1.15,
             }">
            {{ displayText }}
          </p>
        </div>

        <!-- Bottom bar: text input -->
        <div class="shrink-0 border-t border-charcoal/10 p-5 bg-cream/50">
          <input v-model="customText"
                 type="text"
                 placeholder="Type anything to preview..."
                 class="w-full bg-white/70 rounded-2xl px-6 py-4 text-base text-charcoal font-medium
                        shadow-clay-pressed outline-none focus:ring-2 focus:ring-peach/40 transition-all
                        placeholder:text-charcoal/30" />
        </div>
      </div>

      <!-- Right: Controls (fixed width, never shifts) -->
      <div class="w-[360px] shrink-0 rounded-3xl bg-cream/80 backdrop-blur-md shadow-clay-panel p-6 overflow-y-auto flex flex-col gap-5">

        <!-- Section: Font Size -->
        <div>
          <div class="flex justify-between items-center mb-2">
            <span class="text-xs font-black text-charcoal/40 uppercase tracking-widest">字級</span>
            <span class="text-xs font-mono font-bold text-peach">{{ displayFontSize }}px</span>
          </div>
          <input type="range" :min="24" :max="200" v-model.number="displayFontSize"
                 class="clay-slider w-full" style="--slider-color: #FFAE9D" />
        </div>

        <!-- Section: Axes -->
        <div>
          <div class="flex justify-between items-center mb-3">
            <span class="text-xs font-black text-charcoal/40 uppercase tracking-widest">可變軸</span>
            <button @click="resetAxes" class="text-[10px] font-bold text-charcoal/30 hover:text-peach transition-colors uppercase tracking-wider">
              重設
            </button>
          </div>

          <div class="flex flex-col gap-4">
            <div v-for="axis in axisControls" :key="axis.key" class="flex flex-col gap-1">
              <div class="flex justify-between items-center">
                <div class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: axis.color }"></span>
                  <span class="text-xs font-bold text-charcoal/70 uppercase tracking-wider">{{ axis.label }}</span>
                </div>
                <span class="text-xs font-mono font-bold" :style="{ color: axis.color }">{{ axis.value }}</span>
              </div>
              <p class="text-[10px] text-charcoal/40 leading-snug">{{ axis.desc }}</p>
              <input type="range" :min="axis.min" :max="axis.max" :step="axis.step"
                     v-model.number="axis.model.value"
                     class="clay-slider w-full"
                     :style="{ '--slider-color': axis.color }" />
              <div class="flex justify-between text-[10px] font-mono text-charcoal/25">
                <span>{{ axis.min }}</span>
                <span>{{ axis.max }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Section: Presets -->
        <div>
          <span class="text-xs font-black text-charcoal/40 uppercase tracking-widest mb-3 block">創意預設</span>
          <div class="grid grid-cols-2 gap-2">
            <button v-for="preset in presets" :key="preset.name"
                    @click="applyPreset(preset)"
                    class="p-3 rounded-2xl text-left transition-all duration-300
                           hover:-translate-y-0.5 hover:shadow-clay-panel active:translate-y-0.5 active:shadow-clay-pressed"
                    :class="activePreset === preset.name ? 'bg-peach/15 shadow-clay-btn' : 'bg-white/40 shadow-clay-pressed'">
              <span class="text-xs font-black text-charcoal/70 block mb-1">{{ preset.name }}</span>
              <span class="text-[10px] text-charcoal/40 font-medium">{{ preset.desc }}</span>
            </button>
          </div>
        </div>

        <!-- Section: Animation -->
        <div>
          <div class="flex justify-between items-center mb-3">
            <span class="text-xs font-black text-charcoal/40 uppercase tracking-widest">動態展示</span>
          </div>
          <div class="flex flex-col gap-2">
            <button v-for="anim in animations" :key="anim.name"
                    @click="toggleAnimation(anim)"
                    class="flex items-center gap-3 p-3 rounded-2xl transition-all duration-300"
                    :class="activeAnimation === anim.name ? 'bg-peach/15 shadow-clay-btn' : 'bg-white/40 shadow-clay-pressed hover:bg-white/60'">
              <span class="text-lg">{{ anim.icon }}</span>
              <div>
                <span class="text-xs font-bold text-charcoal/70 block">{{ anim.name }}</span>
                <span class="text-[10px] text-charcoal/40">{{ anim.desc }}</span>
              </div>
              <span v-if="activeAnimation === anim.name" class="ml-auto w-2 h-2 rounded-full bg-peach animate-pulse"></span>
            </button>
          </div>
        </div>

         <!-- Section: Why Variable Fonts -->
        <div class="mt-auto pt-4 border-t border-charcoal/10">
          <div class="bg-white/40 rounded-2xl p-4 shadow-clay-pressed">
            <p class="text-xs font-black text-charcoal/50 uppercase tracking-widest mb-2">💡 為什麼用可變字型？</p>
            <ul class="text-xs text-charcoal/60 leading-relaxed flex flex-col gap-1.5 font-medium">
              <li>🗂️ <strong>一個檔案</strong>取代 16+ 個靜態字型</li>
              <li>🎨 <strong>無限變化</strong>在軸值之間平滑過渡</li>
              <li>⚡ <strong>效能更好</strong>更少 HTTP 請求、更小的檔案</li>
              <li>🎬 <strong>動態動畫</strong>軸值可以用 CSS/JS 驅動</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onUnmounted, watch } from 'vue'
import { useFontStore } from '~/stores/fontStore'

useHead({
  title: 'Playground — Typeface DNA Lab',
})

const fontStore = useFontStore()

// Custom text
const customText = ref('')
const displayText = computed(() => customText.value || 'Explore Variable Fonts')
const displayFontSize = ref(72)

// Axis values (local, independent from fontStore)
const axWeight = ref(fontStore.weight || 400)
const axWidth = ref(fontStore.width || 100)
const axSlant = ref(fontStore.slant || 0)
const axOpsz = ref(fontStore.opticalSize || 16)
const axGrad = ref(fontStore.grade || 0)

const liveVariation = computed(() =>
  `'wght' ${axWeight.value}, 'wdth' ${axWidth.value}, 'opsz' ${axOpsz.value}, 'GRAD' ${axGrad.value}, 'slnt' ${axSlant.value}`
)

const axisControls = computed(() => [
  { key: 'wght', label: 'Weight 字重', desc: '筆畫粗細，從極細到極粗', min: 100, max: 1000, step: 1, value: axWeight.value, model: axWeight, color: '#FFAE9D' },
  { key: 'wdth', label: 'Width 字寬', desc: '字型寬度，窄體到寬體', min: 25, max: 151, step: 1, value: `${axWidth.value}%`, model: axWidth, color: '#A3D2FA' },
  { key: 'slnt', label: 'Slant 傾斜', desc: '字型傾斜角度，模擬斜體效果', min: -10, max: 0, step: 0.1, value: `${axSlant.value}°`, model: axSlant, color: '#A0E8AF' },
  { key: 'opsz', label: 'Optical Size 視覺尺寸', desc: '依顯示大小自動微調筆畫細節', min: 8, max: 144, step: 1, value: `${axOpsz.value}pt`, model: axOpsz, color: '#FFD966' },
  { key: 'GRAD', label: 'Grade 級數', desc: '不改變字寬的情況下調整筆畫粗細', min: -200, max: 150, step: 1, value: axGrad.value, model: axGrad, color: '#CE93D8' },
])

function resetAxes() {
  axWeight.value = 400
  axWidth.value = 100
  axSlant.value = 0
  axOpsz.value = 16
  axGrad.value = 0
  activePreset.value = ''
  stopAnimation()
}

// Presets
const activePreset = ref('')
const presets = [
  { name: '海報標題', desc: '粗・寬・大氣', wght: 900, wdth: 151, slnt: 0, opsz: 144, grad: 0 },
  { name: '內文閱讀', desc: '舒適的閱讀體驗', wght: 400, wdth: 100, slnt: 0, opsz: 12, grad: 0 },
  { name: '斜體強調', desc: '速度感・衝勁', wght: 700, wdth: 100, slnt: -10, opsz: 48, grad: 0 },
  { name: '極細標語', desc: '高級感・奢華', wght: 100, wdth: 151, slnt: 0, opsz: 144, grad: -200 },
  { name: '窄體緊湊', desc: '空間有限時的最佳解', wght: 500, wdth: 25, slnt: 0, opsz: 16, grad: 0 },
  { name: '粗體警告', desc: '不容忽視的訊息', wght: 1000, wdth: 100, slnt: -5, opsz: 48, grad: 150 },
]

function applyPreset(preset: typeof presets[0]) {
  activePreset.value = preset.name
  stopAnimation()
  axWeight.value = preset.wght
  axWidth.value = preset.wdth
  axSlant.value = preset.slnt
  axOpsz.value = preset.opsz
  axGrad.value = preset.grad
}

// Animations
const activeAnimation = ref('')
let animFrame: number | null = null
let animStartTime: number | null = null

const animations = [
  { name: '呼吸', icon: '🫁', desc: '字重在輕與重之間緩慢呼吸', fn: breathe },
  { name: '心跳', icon: '💓', desc: '字寬像心跳一樣膨脹收縮', fn: heartbeat },
  { name: '漫步', icon: '🚶', desc: '所有軸值緩慢漫遊', fn: wander },
  { name: '搖滾', icon: '🎸', desc: '狂野地在極端值之間搖擺', fn: rock },
]

function toggleAnimation(anim: typeof animations[0]) {
  if (activeAnimation.value === anim.name) {
    stopAnimation()
    return
  }
  stopAnimation()
  activeAnimation.value = anim.name
  activePreset.value = ''
  animStartTime = null
  
  const loop = (time: number) => {
    if (!animStartTime) animStartTime = time
    const t = (time - animStartTime) / 1000
    anim.fn(t)
    animFrame = requestAnimationFrame(loop)
  }
  animFrame = requestAnimationFrame(loop)
}

function stopAnimation() {
  activeAnimation.value = ''
  if (animFrame) {
    cancelAnimationFrame(animFrame)
    animFrame = null
  }
}

function breathe(t: number) {
  const ease = (Math.sin(t * 1.2) + 1) / 2
  axWeight.value = Math.round(200 + ease * 700)
  axGrad.value = Math.round(-100 + ease * 200)
}

function heartbeat(t: number) {
  // Double-bump heartbeat pattern
  const cycle = t % 1.2
  let beat = 0
  if (cycle < 0.15) beat = Math.sin(cycle / 0.15 * Math.PI)
  else if (cycle > 0.25 && cycle < 0.4) beat = Math.sin((cycle - 0.25) / 0.15 * Math.PI) * 0.6
  axWidth.value = Math.round(80 + beat * 71)
  axWeight.value = Math.round(400 + beat * 500)
}

function wander(t: number) {
  axWeight.value = Math.round(550 + 400 * Math.sin(t * 0.7))
  axWidth.value = Math.round(88 + 50 * Math.sin(t * 0.5 + 1))
  axSlant.value = Math.round((-5 + 5 * Math.sin(t * 0.8 + 2)) * 10) / 10
  axOpsz.value = Math.round(76 + 60 * Math.sin(t * 0.6 + 3))
  axGrad.value = Math.round(75 * Math.sin(t * 0.4 + 4))
}

function rock(t: number) {
  const speed = 3
  axWeight.value = Math.round(550 + 450 * Math.sin(t * speed))
  axWidth.value = Math.round(88 + 63 * Math.sin(t * speed * 1.3 + 0.5))
  axSlant.value = Math.round((-5 + 5 * Math.sin(t * speed * 0.7)) * 10) / 10
  axGrad.value = Math.round(150 * Math.sin(t * speed * 1.1 + 1))
}

onUnmounted(() => {
  stopAnimation()
})
</script>

<style scoped>
.clay-slider {
  -webkit-appearance: none;
  appearance: none;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(145deg, #e8e3db, #ffffff);
  box-shadow: inset 2px 2px 4px #d9d4cc, inset -2px -2px 4px #ffffff;
  outline: none;
  cursor: pointer;
}

.clay-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--slider-color, #FFAE9D);
  box-shadow: 3px 3px 6px rgba(0,0,0,0.15), -2px -2px 4px rgba(255,255,255,0.8);
  border: 3px solid white;
  cursor: grab;
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.clay-slider::-webkit-slider-thumb:active {
  cursor: grabbing;
  transform: scale(0.85);
}

.clay-slider::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--slider-color, #FFAE9D);
  box-shadow: 3px 3px 6px rgba(0,0,0,0.15), -2px -2px 4px rgba(255,255,255,0.8);
  border: 3px solid white;
  cursor: grab;
}
</style>
