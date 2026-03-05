<template>
  <main class="relative min-h-screen h-screen bg-cream overflow-hidden font-sans flex flex-col">
    
    <!-- Top nav -->
    <header class="relative z-20 flex items-center justify-between px-8 py-4 shrink-0">
      <NuxtLink to="/lab" class="font-mono text-charcoal/50 text-xs tracking-widest uppercase hover:text-peach transition-colors font-bold">
        ← 重新測驗
      </NuxtLink>
      <span class="font-bold text-peach tracking-widest text-xs uppercase">你的 T-DNA 身分卡</span>
      <span></span>
    </header>

    <!-- Card + Actions layout -->
    <div class="flex-1 flex items-center justify-center gap-8 px-8 pb-8">

      <!-- The Share Card (captured for export) -->
      <div ref="cardRef" 
           class="w-[420px] rounded-3xl overflow-hidden shadow-2xl shrink-0"
           style="aspect-ratio: 3/4;">
        
        <!-- Card background gradient based on personality -->
        <div class="w-full h-full flex flex-col relative"
             :style="{ background: cardGradient }">
          
          <!-- Top section: T-DNA code + title -->
          <div class="pt-10 px-8 text-center relative z-10">
            <p class="text-xs font-black uppercase tracking-[0.3em] mb-5 text-white/90"
               style="text-shadow: 0 1px 4px rgba(0,0,0,0.3)">T-DNA PROFILER</p>
            
            <!-- T-DNA Code badges -->
            <div class="flex justify-center gap-3 mb-6">
              <span v-for="(code, i) in tDNACodes" :key="i"
                    class="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg"
                    :style="{ backgroundColor: 'rgba(255,255,255,0.35)', backdropFilter: 'blur(8px)', textShadow: '0 1px 3px rgba(0,0,0,0.2)' }">
                {{ code }}
              </span>
            </div>

            <!-- Personality title -->
            <h1 class="text-4xl font-black text-white leading-tight mb-2"
                style="text-shadow: 0 2px 8px rgba(0,0,0,0.25)">
              {{ profile.title }}
            </h1>
            <p class="text-base font-bold text-white/80" style="text-shadow: 0 1px 3px rgba(0,0,0,0.2)">{{ tDNACode }}</p>
          </div>

          <!-- Large character display -->
          <div class="flex-1 flex items-center justify-center relative z-10">
            <span class="text-[160px] leading-none text-white/25 font-sans select-none"
                  :style="{ fontVariationSettings: fontStore.fontVariationSettings }">
              {{ fontStore.character }}
            </span>
          </div>

          <!-- Bottom section: description + role -->
          <div class="px-6 pb-8 relative z-10">
            <div class="bg-black/20 backdrop-blur-sm rounded-2xl p-5 mb-4">
              <p class="text-sm text-white leading-relaxed font-semibold"
                 style="text-shadow: 0 1px 2px rgba(0,0,0,0.15)">
                {{ profile.description }}
              </p>
            </div>
            <p class="text-xs text-white/80 text-center font-bold tracking-wider"
               style="text-shadow: 0 1px 3px rgba(0,0,0,0.2)">
              最適角色：{{ profile.roleShort }}
            </p>
          </div>

          <!-- Decorative corner elements -->
          <div class="absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2 border-white/30 rounded-tl-sm"></div>
          <div class="absolute top-5 right-5 w-5 h-5 border-t-2 border-r-2 border-white/30 rounded-tr-sm"></div>
          <div class="absolute bottom-5 left-5 w-5 h-5 border-b-2 border-l-2 border-white/30 rounded-bl-sm"></div>
          <div class="absolute bottom-5 right-5 w-5 h-5 border-b-2 border-r-2 border-white/30 rounded-br-sm"></div>
        </div>
      </div>

      <!-- Actions panel -->
      <div class="flex flex-col gap-4 w-64">
        <h3 class="text-xl font-black text-charcoal mb-2">分享你的 T-DNA</h3>
        <p class="text-sm text-charcoal/50 leading-relaxed">
          把你的字體人格卡片下載下來，分享給朋友看看他們是哪種類型！
        </p>
        
        <!-- Download button -->
        <button @click="downloadCard" 
                :disabled="isDownloading"
                class="w-full py-4 bg-peach rounded-2xl shadow-clay-btn text-white font-extrabold text-base tracking-wider
                       transition-all duration-500 ease-bouncy hover:-translate-y-1 hover:shadow-clay-panel 
                       active:translate-y-1 active:scale-95 active:shadow-clay-pressed
                       disabled:opacity-50 disabled:cursor-wait">
          {{ isDownloading ? '匯出中...' : '📷 下載圖片' }}
        </button>

        <!-- Copy link button -->
        <button @click="copyLink"
                class="w-full py-3 rounded-2xl bg-charcoal/5 text-charcoal/60 font-bold text-sm tracking-wider
                       hover:bg-charcoal/10 transition-all">
          {{ copied ? '✓ 已複製！' : '🔗 複製連結' }}
        </button>

        <!-- Axis details -->
        <div class="mt-4 flex flex-col gap-2 p-4 bg-white/50 rounded-2xl shadow-clay-pressed">
          <p class="text-[10px] font-bold text-charcoal/40 uppercase tracking-widest mb-1">你的字型軸值</p>
          <div v-for="axis in axes" :key="axis.label" class="flex justify-between items-center">
            <span class="text-xs font-mono text-charcoal/40 uppercase tracking-wider">{{ axis.label }}</span>
            <span class="text-xs font-mono font-bold" :style="{ color: axis.color }">{{ axis.value }}</span>
          </div>
        </div>

        <!-- Navigation -->
        <div class="flex gap-2 mt-2">
          <NuxtLink to="/lab" class="flex-1 py-3 rounded-2xl bg-charcoal/5 text-charcoal/50 font-bold text-xs tracking-wider text-center
                                     hover:bg-charcoal/10 transition-all">
            ← 重新測驗
          </NuxtLink>
          <NuxtLink to="/playground" class="flex-1 py-3 rounded-2xl bg-baby-blue/20 text-baby-blue font-bold text-xs tracking-wider text-center
                                            hover:bg-baby-blue/30 transition-all">
            Playground →
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useFontStore } from '~/stores/fontStore'

useHead({
  title: 'T-DNA 身分卡 — Typeface DNA Lab',
})

const fontStore = useFontStore()
const cardRef = ref<HTMLElement | null>(null)
const isDownloading = ref(false)
const copied = ref(false)

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])
const tDNACode = computed(() => tDNACodes.value.join(''))

// Card gradient based on dominant trait
const cardGradient = computed(() => {
  const code = tDNACode.value
  const gradients: Record<string, string> = {
    'LCRT': 'linear-gradient(135deg, #B8D8BA 0%, #71A576 50%, #4A7C50 100%)',
    'LCRD': 'linear-gradient(135deg, #FFB8A8 0%, #E87461 50%, #C44D3C 100%)',
    'LCIT': 'linear-gradient(135deg, #A8D4F5 0%, #5BA3D9 50%, #3578B2 100%)',
    'LCID': 'linear-gradient(135deg, #FFE4A0 0%, #E8B83D 50%, #C49A28 100%)',
    'LERT': 'linear-gradient(135deg, #C8E6C9 0%, #81C784 50%, #4CAF50 100%)',
    'LERD': 'linear-gradient(135deg, #FFCCBC 0%, #FF8A65 50%, #E64A19 100%)',
    'LEIT': 'linear-gradient(135deg, #B3E5FC 0%, #4FC3F7 50%, #0288D1 100%)',
    'LEID': 'linear-gradient(135deg, #FFF9C4 0%, #FFF176 50%, #F9A825 100%)',
    'BCRT': 'linear-gradient(135deg, #546E7A 0%, #37474F 50%, #263238 100%)',
    'BCRD': 'linear-gradient(135deg, #78909C 0%, #455A64 50%, #1B2631 100%)',
    'BCIT': 'linear-gradient(135deg, #7CB342 0%, #558B2F 50%, #33691E 100%)',
    'BCID': 'linear-gradient(135deg, #8D6E63 0%, #5D4037 50%, #3E2723 100%)',
    'BERT': 'linear-gradient(135deg, #FFAB91 0%, #FF7043 50%, #E64A19 100%)',
    'BERD': 'linear-gradient(135deg, #CE93D8 0%, #AB47BC 50%, #7B1FA2 100%)',
    'BEIT': 'linear-gradient(135deg, #FFD54F 0%, #FF8F00 50%, #E65100 100%)',
    'BEID': 'linear-gradient(135deg, #EF5350 0%, #C62828 50%, #7F0000 100%)',
  }
  return gradients[code] || 'linear-gradient(135deg, #FFAE9D 0%, #E87461 50%, #C44D3C 100%)'
})

// Profiles (same as LabStats)
const profiles: Record<string, { title: string; description: string; roleShort: string }> = {
  'LCRT': { title: '角落生物保護協會', description: '你就像內文裡的標點符號，不張揚卻不可或缺。你極度需要個人空間，總是默默觀察一切。', roleShort: '條款合約的附註小字' },
  'LCRD': { title: '毒舌小透明', description: '平時在群體中幾乎隱形，但只要一開口，精準的洞察力與銳利的措辭總能一針見血戳破盲點。', roleShort: '電影海報底部的影評引言' },
  'LCIT': { title: '隨風搖曳的小草', description: '邊緣且充滿行動力，但往往因為太好說話而跟著別人的節奏跑。你的彈性是你最大的武器。', roleShort: '法語草寫裝飾' },
  'LCID': { title: '焦慮的鍵盤俠', description: '神經質的極致。你的思緒轉得極快，對細節有著病態的執著，喜歡在自己的小天地裡發號施令。', roleShort: '當代藝術展的展品敘述' },
  'LERT': { title: '隨和的背景音', description: '四海之內皆兄弟，脾氣好到近乎沒有底線。你就像白噪音，有你在大家都覺得很放鬆。', roleShort: '咖啡廳菜單的品項名稱' },
  'LERD': { title: '裝熟的觀察家', description: '看似跟誰都能聊上兩句，但內心其實一直冷靜地為每個人打分數。', roleShort: '精品雜誌的跨頁大標題' },
  'LEIT': { title: '無害的派對動物', description: '永遠充滿活力，到處亂場，但因為個性太過圓滑，從來不會得罪人。你是群體裡的潤滑劑。', roleShort: '音樂祭海報的演出陣容' },
  'LEID': { title: '高調的空殼', description: '極度張狂、極度搶眼，但如果深究細節會發現你其實沒想那麼多。你是天生的焦點製造機。', roleShort: '八卦雜誌的爆料標題' },
  'BCRT': { title: '無聲的壓迫感', description: '話不多，但只要你一出現，周圍的空氣就會瞬間凝結。極度內斂，卻散發著不容質疑的穩重感。', roleShort: '金融財報的警告標語' },
  'BCRD': { title: '冷酷霸道總裁', description: '精明幹練，領地意識極強。你說話字字珠璣，銳利且不留情面，是天生的決策者。', roleShort: '跨國企業的品牌 Logotype' },
  'BCIT': { title: '悶葫蘆野馬', description: '平時看著悶聲不響，但其實是個行動派。一旦鎖定目標，爆發力與執行力會讓周圍的人大吃一驚。', roleShort: '跑車廣告的性能數據' },
  'BCID': { title: '致命狙擊手', description: '極端內斂卻又極度衝動。你總是能在混亂中找到最致命的切入點，然後一擊必殺。', roleShort: '驚悚電影的副標題' },
  'BERT': { title: '溫暖的神木', description: '氣場溫和強大，是所有人最想依靠的對象。你心胸寬大，總是穩穩地罩著身邊的人。', roleShort: '童書繪本的書名標題' },
  'BERD': { title: '權威演說家', description: '天生的意見領袖。你喜歡廣泛交友，說話極具煽動力與邏輯，永遠是舞台上最亮眼的人。', roleShort: '政治人物競選海報的主視覺' },
  'BEIT': { title: '爽朗的破冰船', description: '熱情奔放，行動力破表！你不拘小節，走到哪裡都能立刻炒熱氣氛，是最佳的活動發起人。', roleShort: '運動品牌 SALE 的動態字樣' },
  'BEID': { title: '毀滅系自走砲', description: '最粗、最寬、最斜、最銳利。你是絕對的瘋子，毫無顧忌地橫衝直撞，打破所有常規。', roleShort: '重金屬搖滾專輯封面' },
}

const profile = computed(() => {
  return profiles[tDNACode.value] || { title: '未知人格', description: '—', roleShort: '—' }
})

const axes = computed(() => [
  { label: 'wght', value: fontStore.weight, color: '#FFAE9D' },
  { label: 'wdth', value: `${fontStore.width}%`, color: '#A3D2FA' },
  { label: 'slnt', value: `${fontStore.slant}°`, color: '#A0E8AF' },
  { label: 'opsz', value: `${fontStore.opticalSize}pt`, color: '#FFD966' },
])

async function downloadCard() {
  if (!cardRef.value) return
  isDownloading.value = true
  
  try {
    const { toPng } = await import('html-to-image')
    const dataUrl = await toPng(cardRef.value, {
      pixelRatio: 2,
      quality: 0.95,
    })
    
    const link = document.createElement('a')
    link.download = `T-DNA_${tDNACode.value}.png`
    link.href = dataUrl
    link.click()
  } catch (e) {
    console.error('Failed to export card:', e)
  } finally {
    isDownloading.value = false
  }
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>
