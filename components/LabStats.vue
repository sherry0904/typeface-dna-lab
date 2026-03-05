<template>
  <div class="flex flex-col h-full bg-cream/80 backdrop-blur-md rounded-3xl shadow-clay-panel p-8 overflow-y-auto">
    
    <!-- T-DNA Code Display -->
    <div class="text-center mb-6">
      <p class="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-4">Your T-DNA</p>
      
      <!-- Big T-DNA Code Badges -->
      <div class="flex justify-center gap-3 mb-4">
        <span v-for="(code, i) in tDNACodes" :key="i"
              class="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-clay-btn"
              :style="{ 
                backgroundColor: codeColors[i], 
                animation: `popReveal 0.6s ${i * 0.12}s both cubic-bezier(0.34, 1.56, 0.64, 1)` 
              }">
          {{ code }}
        </span>
      </div>

      <!-- Personality Title -->
      <h2 class="text-3xl font-black text-charcoal mb-1" style="animation: fadeUp 0.8s 0.6s both ease-out">
        {{ profile.title }}
      </h2>
      <p class="text-sm text-charcoal/40 font-bold" style="animation: fadeUp 0.8s 0.8s both ease-out">T-DNA: {{ tDNACode }}</p>
    </div>

    <!-- Personality Description -->
    <div class="bg-white/50 rounded-2xl p-5 shadow-clay-pressed mb-5" style="animation: fadeUp 0.8s 1s both ease-out">
      <p class="text-base text-charcoal/70 leading-relaxed font-medium">
        {{ profile.description }}
      </p>
    </div>

    <!-- Best Role -->
    <div class="text-center mb-5" style="animation: fadeUp 0.8s 1.2s both ease-out">
      <p class="text-xs font-bold text-charcoal/40 uppercase tracking-widest mb-2">最適合的排版角色</p>
      <p class="text-base font-bold text-charcoal/80 leading-relaxed">
        {{ profile.role }}
      </p>
    </div>

    <!-- Axis Values Grid -->
    <div class="grid grid-cols-2 gap-3 mb-5" style="animation: fadeUp 0.8s 1.4s both ease-out">
      <div v-for="axis in axes" :key="axis.label" 
           class="bg-white/40 rounded-xl p-3 flex flex-col items-center gap-1">
        <span class="text-[10px] font-mono text-charcoal/40 uppercase tracking-wider">{{ axis.label }}</span>
        <span class="text-lg font-black" :style="{ color: axis.color }">{{ axis.value }}</span>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="mt-auto flex flex-col gap-3" style="animation: fadeUp 0.8s 1.6s both ease-out">
      <NuxtLink to="/insitu" 
        class="w-full py-4 bg-peach rounded-2xl shadow-clay-btn text-white font-extrabold text-base tracking-widest text-center
               transition-all duration-500 ease-bouncy hover:-translate-y-1 hover:shadow-clay-panel 
               active:translate-y-1 active:scale-95 active:shadow-clay-pressed uppercase block">
        🎴 查看身分卡 →
      </NuxtLink>
      
      <button @click="$emit('restart')"
        class="w-full py-3 rounded-2xl bg-charcoal/5 text-charcoal/50 font-bold text-sm tracking-wider
               hover:bg-charcoal/10 transition-all">
        🔄 重新測驗
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFontStore } from '~/stores/fontStore'

defineEmits<{
  (e: 'restart'): void
}>()

const fontStore = useFontStore()

const codeColors = ['#FFAE9D', '#A3D2FA', '#A0E8AF', '#FFD966']

const tDNACodes = computed(() => [
  fontStore.weight > 550 ? 'B' : 'L',
  fontStore.width > 88 ? 'E' : 'C',
  fontStore.slant < -5 ? 'I' : 'R',
  fontStore.opticalSize > 76 ? 'D' : 'T',
])

const tDNACode = computed(() => tDNACodes.value.join(''))

const profiles: Record<string, { title: string; description: string; role: string }> = {
  'LCRT': { title: '角落生物保護協會', description: '你就像內文裡的標點符號，不張揚卻不可或缺。你極度需要個人空間，總是默默觀察一切。', role: '條款合約的附註小字（負責守護真相與底線）' },
  'LCRD': { title: '毒舌小透明', description: '平時在群體中幾乎隱形，但只要一開口，精準的洞察力與銳利的措辭總能一針見血戳破盲點。', role: '電影海報底部的影評引言（字體雖小，殺傷力極大）' },
  'LCIT': { title: '隨風搖曳的小草', description: '邊緣且充滿行動力，但往往因為太好說話而跟著別人的節奏跑。你的彈性是你最大的武器。', role: '服飾型錄旁邊的法語草寫裝飾（負責營造氛圍）' },
  'LCID': { title: '焦慮的鍵盤俠', description: '神經質的極致。你的思緒轉得極快，對細節有著病態的執著，喜歡在自己的小天地裡發號施令。', role: '當代藝術展裡的展品敘述（看不懂但覺得很厲害）' },
  'LERT': { title: '隨和的背景音', description: '四海之內皆兄弟，脾氣好到近乎沒有底線。你就像白噪音，有你在大家都覺得很放鬆。', role: '咖啡廳菜單的品項名稱（溫柔地佔據每一頁）' },
  'LERD': { title: '裝熟的觀察家', description: '看似跟誰都能聊上兩句，但內心其實一直冷靜地為每個人打分數。社交距離很廣，但防備心很重。', role: '精品雜誌的跨頁大標題（華麗外放，但不可褻玩）' },
  'LEIT': { title: '無害的派對動物', description: '永遠充滿活力，到處亂場，但因為個性太過圓滑，從來不會得罪人。你是群體裡的潤滑劑。', role: '音樂祭海報上的演出陣容名單（熱鬧、動感、塞滿滿）' },
  'LEID': { title: '高調的空殼', description: '極度張狂、極度搶眼，但如果深究細節會發現你其實沒想那麼多。你是天生的焦點製造機。', role: '八卦雜誌的爆料斗大標題（吸睛第一，內容再說）' },
  'BCRT': { title: '無聲的壓迫感', description: '話不多，但只要你一出現，周圍的空氣就會瞬間凝結。極度內斂，卻散發著不容質疑的穩重感。', role: '金融財報上的最終警告標語（絕對的信任與威嚴）' },
  'BCRD': { title: '冷酷霸道總裁', description: '精明幹練，領地意識極強。你說話字字珠璣，銳利且不留情面，是天生的決策者。', role: '跨國企業的品牌 Logotype（權威、冷靜、價值連城）' },
  'BCIT': { title: '悶葫蘆野馬', description: '平時看著悶聲不響，但其實是個行動派。一旦鎖定目標，爆發力與執行力會讓周圍的人大吃一驚。', role: '跑車廣告上的性能數據（滿滿的力量準備釋放）' },
  'BCID': { title: '致命狙擊手', description: '極端內斂卻又極度衝動。你總是能在混亂中找到最致命的切入點，然後一擊必殺。', role: '驚悚電影的副標題（充滿壓迫感的神祕襲擊）' },
  'BERT': { title: '溫暖的神木', description: '氣場溫和強大，是所有人最想依靠的對象。你心胸寬大，總是穩穩地罩著身邊的人。', role: '童書繪本的書名標題（給人滿滿的安全感）' },
  'BERD': { title: '權威演說家', description: '天生的意見領袖。你喜歡廣泛交友，說話極具煽動力與邏輯，永遠是舞台上最亮眼的人。', role: '政治人物競選海報的主視覺（大聲、清晰、說服力十足）' },
  'BEIT': { title: '爽朗的破冰船', description: '熱情奔放，行動力破表！你不拘小節，走到哪裡都能立刻炒熱氣氛，是最佳的活動發起人。', role: '運動品牌 SALE 大特價的動態字樣（充滿力量與煽動感）' },
  'BEID': { title: '毀滅系自走砲', description: '最粗、最寬、最斜、最銳利。你是絕對的瘋子，毫無顧忌地橫衝直撞，打破所有常規。', role: '重金屬搖滾樂團的專輯封面（要多狂有多狂）' },
}

const profile = computed(() => {
  return profiles[tDNACode.value] || { title: '未知人格', description: '—', role: '—' }
})

const axes = computed(() => [
  { label: 'wght', value: fontStore.weight, color: '#FFAE9D' },
  { label: 'wdth', value: `${fontStore.width}%`, color: '#A3D2FA' },
  { label: 'slnt', value: `${fontStore.slant}°`, color: '#A0E8AF' },
  { label: 'opsz', value: `${fontStore.opticalSize}pt`, color: '#FFD966' },
])
</script>

<style scoped>
@keyframes popReveal {
  0% { opacity: 0; transform: scale(0.3) rotateY(90deg); }
  60% { opacity: 1; transform: scale(1.15) rotateY(-10deg); }
  100% { opacity: 1; transform: scale(1) rotateY(0deg); }
}

@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
</style>
