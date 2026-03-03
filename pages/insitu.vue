<template>
  <div class="w-screen h-screen bg-charcoal flex flex-col overflow-hidden">
    <!-- Nav -->
    <header class="flex items-center justify-between px-10 py-4 border-b border-dimgrey shrink-0 z-10">
      <NuxtLink to="/lab" class="font-mono text-lime text-xs tracking-widest uppercase hover:opacity-70 transition-opacity">
        ← The Lab
      </NuxtLink>
      <span class="font-mono text-guide text-xs tracking-wider">IN-SITU PREVIEW</span>
    </header>

    <!-- 50/50 split -->
    <div class="flex flex-1 overflow-hidden">

      <!-- Left: High-Fashion Magazine Spread -->
      <section class="relative flex-1 overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-[#EAEAEA] via-[#CCCCCC] to-[#999999]">
        <!-- Luxury overlay lighting -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        
        <div class="relative z-10 text-center flex flex-col items-center gap-4">
          <p class="font-mono text-[#111] text-[10px] tracking-[0.4em] uppercase">Spring / Summer Issue</p>
          <h2 class="font-sans text-[#111] tracking-tight transition-all duration-300"
              :style="{
                fontSize: 'clamp(4rem, 8vw, 9rem)',
                lineHeight: '0.9',
                fontVariationSettings: fontStore.fontVariationSettings
              }">
            VOGUE
          </h2>
          <p class="font-mono text-[#333] text-xs tracking-[0.25em] uppercase mt-2">
            Reinventing Elegance
          </p>
        </div>
        <!-- Corner label -->
        <span class="absolute bottom-6 left-6 font-mono text-[#888] text-[9px] tracking-widest uppercase">
          High-Fashion Magazine Spread
        </span>
      </section>

      <!-- Divider -->
      <div class="w-px bg-dimgrey shrink-0" />

      <!-- Right: Mobile Banking App -->
      <section class="relative flex-1 overflow-hidden flex items-center justify-center bg-charcoal">
        <!-- Background lime glow -->
        <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-lime/10 rounded-full blur-3xl pointer-events-none" />

        <!-- Phone frame -->
        <div class="relative z-10 w-[320px] bg-black rounded-[40px] border border-dimgrey overflow-hidden shadow-2xl"
             style="height: 680px;">
          <!-- Notch -->
          <div class="mx-auto mt-4 w-24 h-5 bg-dimgrey rounded-full" />

          <!-- App content -->
          <div class="flex flex-col gap-8 px-8 pt-8 relative z-20">
            <div class="flex flex-col gap-1">
              <span class="font-mono text-guide text-xs">Your Balance</span>
              <span class="font-sans text-lime text-4xl tracking-tight transition-all duration-300"
                    :style="{ fontVariationSettings: fontStore.fontVariationSettings }">
                $24,590.00
              </span>
            </div>

            <!-- Quick actions -->
            <div class="grid grid-cols-3 gap-3">
              <button v-for="action in actions" :key="action"
                      class="flex flex-col items-center gap-2 p-3 bg-panel rounded-2xl border border-dimgrey hover:border-lime/50 transition-colors">
                <div class="w-8 h-8 rounded-full bg-dimgrey flex items-center justify-center">
                  <div class="w-3 h-3 rounded-sm bg-lime/70" />
                </div>
                <span class="font-mono text-snow/70 text-[9px] uppercase tracking-wider">{{ action }}</span>
              </button>
            </div>

            <!-- Transaction list -->
            <div class="flex flex-col gap-3">
              <p class="font-mono text-guide text-[10px] uppercase tracking-widest">Recent</p>
              <div v-for="tx in transactions" :key="tx.name"
                   class="flex justify-between items-center py-3 border-b border-dimgrey/50">
                <div class="flex flex-col">
                  <span class="font-sans text-snow text-sm transition-all duration-300"
                        :style="{ fontVariationSettings: fontStore.fontVariationSettings }">{{ tx.name }}</span>
                  <span class="font-mono text-guide text-[10px]">{{ tx.date }}</span>
                </div>
                <span :class="tx.amount.startsWith('+') ? 'text-lime' : 'text-snow/60'"
                      class="font-mono text-sm">{{ tx.amount }}</span>
              </div>
            </div>
          </div>
        </div>

        <span class="absolute bottom-6 right-6 font-mono text-guide text-[9px] tracking-widest uppercase">
          Mobile Banking App Interface
        </span>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFontStore } from '~/stores/fontStore'

useHead({
  title: 'In-Situ — Typeface DNA Lab',
})

const fontStore = useFontStore()

const actions = ['Send', 'Receive', 'Invest']
const transactions = [
  { name: 'Apple Store', date: 'Mar 02', amount: '-$129.00' },
  { name: 'Salary', date: 'Mar 01', amount: '+$6,400.00' },
  { name: 'Spotify', date: 'Feb 28', amount: '-$9.99' },
]
</script>
