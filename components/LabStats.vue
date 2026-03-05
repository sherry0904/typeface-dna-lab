<template>
  <aside class="flex flex-col gap-4 p-5 bg-cream/80 backdrop-blur-md rounded-3xl shadow-clay-panel w-60 shrink-0">
    
    <!-- T-DNA Code Display -->
    <div class="text-center">
      <p class="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-2">Your T-DNA</p>
      
      <!-- Progressive code reveal -->
      <div class="flex justify-center gap-1.5 mb-2">
        <span v-for="(code, i) in displayCodes" :key="i"
              class="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black transition-all duration-700"
              :class="code === '?' ? 'bg-charcoal/5 text-charcoal/20' : 'text-white shadow-clay-btn'"
              :style="code !== '?' ? { backgroundColor: codeColors[i], transform: 'scale(1)', animation: justRevealed === i ? 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1)' : 'none' } : { transform: 'scale(0.85)' }">
          {{ code }}
        </span>
      </div>

      <!-- Personality title -->
      <Transition name="fade-up">
        <p v-if="allAnswered" class="text-lg font-extrabold" :style="{ color: profileColor }">
          {{ profile.title }}
        </p>
        <p v-else class="text-xs font-mono text-charcoal/30 tracking-wider animate-pulse">
          ⟨ ANALYZING... ⟩
        </p>
      </Transition>
    </div>

    <!-- Personality Description -->
    <Transition name="fade-up">
      <div v-if="allAnswered" class="bg-white/50 rounded-2xl p-4 shadow-clay-pressed">
        <p class="text-sm text-charcoal/70 leading-relaxed font-medium">
          {{ profile.description }}
        </p>
      </div>
      <div v-else class="bg-white/30 rounded-2xl p-4 flex flex-col gap-2">
        <div class="h-2.5 bg-charcoal/5 rounded-full w-full animate-pulse"></div>
        <div class="h-2.5 bg-charcoal/5 rounded-full w-4/5 animate-pulse"></div>
        <div class="h-2.5 bg-charcoal/5 rounded-full w-3/5 animate-pulse"></div>
        <p class="text-xs text-charcoal/25 text-center mt-1">完成測驗後揭曉 ✨</p>
      </div>
    </Transition>

    <!-- Best Role -->
    <Transition name="fade-up">
      <div v-if="allAnswered" class="text-center">
        <p class="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-1">最適角色</p>
        <p class="text-sm font-bold text-charcoal/80 leading-relaxed">
          {{ profile.role }}
        </p>
      </div>
    </Transition>

    <!-- Axis Values -->
    <div class="flex flex-col gap-2.5 pt-3 border-t border-charcoal/10">
      <div v-for="axis in axes" :key="axis.label" class="flex justify-between items-center">
        <span class="text-xs font-mono text-charcoal/40 uppercase tracking-wider">{{ axis.label }}</span>
        <span class="text-xs font-mono font-bold transition-all duration-300" :style="{ color: axis.color }">{{ axis.value }}</span>
      </div>
    </div>

    <!-- Share Button -->
    <Transition name="fade-up">
      <NuxtLink v-if="allAnswered" to="/insitu" 
        class="w-full py-3.5 mt-2 bg-peach rounded-2xl shadow-clay-btn text-white font-extrabold text-sm tracking-widest text-center
               transition-all duration-500 ease-bouncy hover:-translate-y-1 hover:shadow-clay-panel 
               active:translate-y-1 active:scale-95 active:shadow-clay-pressed uppercase block">
        查看身分卡 →
      </NuxtLink>
    </Transition>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const props = defineProps<{
  answeredCount: number
}>()

const fontStore = useFontStore()
const justRevealed = ref(-1)

const codeColors = ['#FFAE9D', '#A3D2FA', '#A0E8AF', '#FFD966']

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])

const displayCodes = computed(() => {
  return tDNACodes.value.map((code, i) => i < props.answeredCount ? code : '?')
})

const allAnswered = computed(() => props.answeredCount >= 4)

watch(() => props.answeredCount, (newVal, oldVal) => {
  if (newVal > oldVal) {
    justRevealed.value = newVal - 1
    setTimeout(() => { justRevealed.value = -1 }, 600)
  }
})

const profileColor = computed(() => {
  const code = tDNACodes.value.join('')
  const colors: Record<string, string> = {
    'LCRT': '#A0E8AF', 'LCRD': '#FFAE9D', 'LCIT': '#A3D2FA', 'LCID': '#FFD966',
    'LERT': '#A0E8AF', 'LERD': '#FFAE9D', 'LEIT': '#A3D2FA', 'LEID': '#FFD966',
    'BCRT': '#A0E8AF', 'BCRD': '#FFAE9D', 'BCIT': '#A3D2FA', 'BCID': '#FFD966',
    'BERT': '#A0E8AF', 'BERD': '#FFAE9D', 'BEIT': '#A3D2FA', 'BEID': '#FFD966',
  }
  return colors[code] || '#FFAE9D'
})

const profiles: Record<string, { title: string; description: string; role: string }> = {
  'LCRT': { title: '角落生物保護協會', description: '你就像內文裡的標點符號，不張揚卻不可或缺。你極度需要個人空間，總是默默觀察一切。', role: '條款合約的附註小字' },
  'LCRD': { title: '毒舌小透明', description: '平時在群體中幾乎隱形，但只要一開口，精準的洞察力與銳利的措辭總能一針見血戳破盲點。', role: '電影海報底部的影評引言' },
  'LCIT': { title: '隨風搖曳的小草', description: '邊緣且充滿行動力，但往往因為太好說話而跟著別人的節奏跑。你的彈性是你最大的武器。', role: '服飾型錄旁邊的法語草寫裝飾' },
  'LCID': { title: '焦慮的鍵盤俠', description: '神經質的極致。你的思緒轉得極快，對細節有著病態的執著，喜歡在自己的小天地裡發號施令。', role: '當代藝術展裡的展品敘述' },
  'LERT': { title: '隨和的背景音', description: '四海之內皆兄弟，脾氣好到近乎沒有底線。你就像白噪音，有你在大家都覺得很放鬆。', role: '咖啡廳菜單的品項名稱' },
  'LERD': { title: '裝熟的觀察家', description: '看似跟誰都能聊上兩句，但內心其實一直冷靜地為每個人打分數。社交距離很廣，但防備心很重。', role: '精品雜誌的跨頁大標題' },
  'LEIT': { title: '無害的派對動物', description: '永遠充滿活力，到處亂場，但因為個性太過圓滑，從來不會得罪人。你是群體裡的潤滑劑。', role: '音樂祭海報上的演出陣容名單' },
  'LEID': { title: '高調的空殼', description: '極度張狂、極度搶眼，但如果深究細節會發現你其實沒想那麼多。你是天生的焦點製造機。', role: '八卦雜誌的爆料斗大標題' },
  'BCRT': { title: '無聲的壓迫感', description: '話不多，但只要你一出現，周圍的空氣就會瞬間凝結。極度內斂，卻散發著不容質疑的穩重感。', role: '金融財報上的最終警告標語' },
  'BCRD': { title: '冷酷霸道總裁', description: '精明幹練，領地意識極強。你說話字字珠璣，銳利且不留情面，是天生的決策者。', role: '跨國企業的品牌 Logotype' },
  'BCIT': { title: '悶葫蘆野馬', description: '平時看著悶聲不響，但其實是個行動派。一旦鎖定目標，爆發力與執行力會讓周圍的人大吃一驚。', role: '跑車廣告上的性能數據' },
  'BCID': { title: '致命狙擊手', description: '極端內斂卻又極度衝動。你總是能在混亂中找到最致命的切入點，然後一擊必殺。', role: '驚悚電影的副標題' },
  'BERT': { title: '溫暖的神木', description: '氣場溫和強大，是所有人最想依靠的對象。你心胸寬大，總是穩穩地罩著身邊的人。', role: '童書繪本的書名標題' },
  'BERD': { title: '權威演說家', description: '天生的意見領袖。你喜歡廣泛交友，說話極具煽動力與邏輯，永遠是舞台上最亮眼的人。', role: '政治人物競選海報的主視覺' },
  'BEIT': { title: '爽朗的破冰船', description: '熱情奔放，行動力破表！你不拘小節，走到哪裡都能立刻炒熱氣氛，是最佳的活動發起人。', role: '運動品牌 SALE 的動態字樣' },
  'BEID': { title: '毀滅系自走砲', description: '最粗、最寬、最斜、最銳利。你是絕對的瘋子，毫無顧忌地橫衝直撞，打破所有常規。', role: '重金屬搖滾樂團的專輯封面' },
}

const profile = computed(() => {
  const code = tDNACodes.value.join('')
  return profiles[code] || { title: '分析中...', description: '移動右側的滑桿來揭曉你的字體性格！', role: '—' }
})

const axes = computed(() => [
  { label: 'wght', value: fontStore.weight, color: '#FFAE9D' },
  { label: 'wdth', value: `${fontStore.width}%`, color: '#A3D2FA' },
  { label: 'slnt', value: `${fontStore.slant}°`, color: '#A0E8AF' },
  { label: 'opsz', value: `${fontStore.opticalSize}pt`, color: '#FFD966' },
])
</script>

<style scoped>
@keyframes popIn {
  0% { transform: scale(0.5) rotate(-10deg); opacity: 0; }
  60% { transform: scale(1.2) rotate(3deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}

.fade-up-enter-active {
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fade-up-enter-from {
  opacity: 0;
  transform: translateY(15px);
}
</style>
