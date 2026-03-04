<template>
  <div class="min-h-screen bg-cream relative overflow-hidden flex items-center justify-center p-8">
    
    <!-- Pastel Bubble Background Typography: DynaComware -->
    <!-- Group 1: Dyna (Top Left) -->
    <div class="breathing-bg-letter text-peach top-[5%] left-[2%] text-[18vw]" style="animation: breathe-weight 12s infinite ease-in-out;">D</div>
    <div class="breathing-bg-letter text-babyblue top-[18%] left-[16%] text-[14vw]" style="animation: breathe-width 15s infinite ease-in-out reverse;">y</div>
    <div class="breathing-bg-letter text-mint top-[8%] left-[28%] opacity-60 text-[16vw]" style="animation: breathe-organic 10s infinite ease-in-out;">n</div>
    <div class="breathing-bg-letter text-vanilla top-[20%] left-[40%] opacity-50 text-[12vw]" style="animation: breathe-weight 9s infinite ease-in-out;">a</div>

    <!-- Group 2: Com (Center Right) -->
    <div class="breathing-bg-letter text-peach top-[35%] right-[25%] opacity-70 text-[20vw]" style="animation: breathe-width 14s infinite ease-in-out;">C</div>
    <div class="breathing-bg-letter text-babyblue top-[25%] right-[15%] opacity-60 text-[16vw]" style="animation: breathe-organic 18s infinite ease-in-out reverse;">o</div>
    <div class="breathing-bg-letter text-mint top-[45%] right-[2%] opacity-40 text-[14vw]" style="animation: breathe-weight 11s infinite ease-in-out;">m</div>

    <!-- Group 3: ware (Bottom Area) -->
    <div class="breathing-bg-letter text-vanilla bottom-[15%] left-[10%] opacity-50 text-[18vw]" style="animation: breathe-width 13s infinite ease-in-out;">w</div>
    <div class="breathing-bg-letter text-peach bottom-[5%] left-[26%] opacity-60 text-[14vw]" style="animation: breathe-organic 16s infinite ease-in-out;">a</div>
    <div class="breathing-bg-letter text-babyblue bottom-[20%] left-[38%] opacity-70 text-[16vw]" style="animation: breathe-weight 10s infinite ease-in-out reverse;">r</div>
    <div class="breathing-bg-letter text-mint bottom-[8%] left-[50%] opacity-50 text-[18vw]" style="animation: breathe-organic 20s infinite ease-in-out;">e</div>

    <!-- Playful Pastel UI Showcase -->
    <div class="relative z-10 w-full max-w-lg bg-cream rounded-3xl p-10 shadow-clay-panel text-charcoal">
      <div class="flex items-center justify-between mb-8">
        <div>
          <p class="text-sm font-bold tracking-widest text-peach uppercase mb-1">Testing Ground</p>
          <h1 class="text-3xl font-extrabold" style="font-variation-settings: 'wght' 800, 'wdth' 120;">Pastel Pop UI</h1>
        </div>
        <div class="w-10 h-10 rounded-full bg-mint shadow-clay-btn flex items-center justify-center border border-white/60">
          <span class="text-charcoal font-bold text-lg drop-shadow-sm">✓</span>
        </div>
      </div>

      <p class="text-lg leading-relaxed mb-10 text-charcoal/80" style="font-variation-settings: 'wght' 400, 'opsz' 14;">
        This is a quick preview of the Playful Pastel & Healing style. It features bouncy elastic physics and bright, soothing colors like jelly candies.
      </p>

      <!-- Mock Slider (Bouncy Jelly Style) -->
      <div class="space-y-4">
        <label class="font-bold flex justify-between text-sm">
          <span>Introvert</span>
          <span>Extrovert</span>
        </label>
        
        <div class="relative h-6 bg-charcoal/5 rounded-full shadow-clay-pressed flex items-center px-1 mt-6">
          <!-- The Track Fill -->
          <div class="absolute left-1 top-1/2 -translate-y-1/2 h-4 bg-mint rounded-full pointer-events-none" :style="{ width: `calc(${sliderValue}% - 8px)` }"></div>
          
          <!-- Invisible Native Range Input -->
          <input type="range" min="0" max="100" v-model="sliderValue" 
                 class="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20 peer" />

          <!-- The Thumb (Bouncy Jelly Sphere) -->
          <!-- We use peer-active to trigger the compression without messing up the translate-x/y positioning -->
          <div class="absolute top-1/2 -translate-y-1/2 w-14 h-14 bg-peach rounded-full flex items-center justify-center pointer-events-none
                      transition-all duration-500 ease-bouncy peer-hover:scale-110 peer-active:duration-150 peer-active:scale-90"
               :style="{ left: `calc(${sliderValue}% - 28px)`, boxShadow: '6px 6px 12px rgba(229,224,216,0.5), -6px -6px 12px #ffffff, inset 2px 2px 5px rgba(255, 255, 255, 0.6), inset -2px -2px 5px rgba(0, 0, 0, 0.05)' }">
            <div class="w-4 h-4 rounded-full bg-charcoal/10 shadow-inner"/>
          </div>
        </div>
        
        <div class="flex justify-between text-xs text-charcoal/30 px-2 mt-2 font-bold">
          <span>|</span>
          <span>|</span>
          <span>|</span>
          <span>|</span>
        </div>
      </div>

      <!-- Mock Button -->
      <!-- Added bouncy active state -->
      <button class="mt-12 w-full py-4 bg-babyblue rounded-2xl shadow-clay-btn text-charcoal font-extrabold text-xl tracking-wide 
                     transition-all duration-500 ease-bouncy hover:-translate-y-1 hover:shadow-clay-panel 
                     active:duration-150 active:translate-y-2 active:scale-95 active:shadow-clay-pressed active:bg-peach border border-white/60">
        Lock Answer
      </button>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Basic testing ground for Playful Pastel UI styling
const sliderValue = ref(50)
</script>
