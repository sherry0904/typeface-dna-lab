<template>
  <aside class="flex flex-col gap-8 p-10 bg-panel border-l border-dimgrey h-full w-80 shrink-0 overflow-y-auto custom-scrollbar">
    <div class="flex flex-col gap-4">
      <h2 class="font-mono text-lime text-lg font-bold tracking-widest uppercase">Specimen_Input</h2>
      <input
        type="text"
        :value="fontStore.character"
        @input="fontStore.setCharacter(($event.target as HTMLInputElement).value)"
        placeholder="Enter text..."
        maxlength="20"
        class="bg-charcoal border border-dimgrey rounded px-4 py-3 font-sans text-snow text-xl focus:border-lime focus:outline-none transition-colors"
      />
    </div>

    <h2 class="font-mono text-lime text-lg font-bold tracking-widest uppercase border-t border-dimgrey pt-6">DNA_PARAMETERS</h2>

    <!-- Weight -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Weight (wght)</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.weight }}</span>
      </div>
      <input
        type="range"
        min="100"
        max="1000"
        step="1"
        :value="fontStore.weight"
        @input="fontStore.setWeight(Number(($event.target as HTMLInputElement).value))"
        class="custom-slider"
      />
    </div>

    <!-- Width -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Width (wdth)</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.width }}%</span>
      </div>
      <input
        type="range"
        min="25"
        max="151"
        step="1"
        :value="fontStore.width"
        @input="fontStore.setWidth(Number(($event.target as HTMLInputElement).value))"
        class="custom-slider"
      />
    </div>

    <!-- Optical Size -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Optical Size (opsz)</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.opticalSize }}pt</span>
      </div>
      <input
        type="range"
        min="8"
        max="144"
        step="1"
        :value="fontStore.opticalSize"
        @input="fontStore.setOpticalSize(Number(($event.target as HTMLInputElement).value))"
        class="custom-slider"
      />
    </div>

    <!-- Grade -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Grade (GRAD)</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.grade }}</span>
      </div>
      <input
        type="range"
        min="-200"
        max="150"
        step="1"
        :value="fontStore.grade"
        @input="fontStore.setGrade(Number(($event.target as HTMLInputElement).value))"
        class="custom-slider"
      />
    </div>

    <!-- Slant -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Slant (slnt)</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.slant }}°</span>
      </div>
      <input
        type="range"
        min="-10"
        max="0"
        step="0.1"
        :value="fontStore.slant"
        @input="fontStore.setSlant(Number(($event.target as HTMLInputElement).value))"
        class="custom-slider"
      />
    </div>

    <!-- Toggle Animation -->
    <div class="mt-auto flex items-center gap-4 pt-6 border-t border-dimgrey">
      <button
        class="hover:opacity-70 transition-opacity p-2 rounded-full border border-snow/20 flex items-center justify-center bg-snow/5"
        aria-label="Toggle Animation"
        @click="fontStore.toggleAnimation()"
      >
        <svg v-if="!fontStore.isAnimating" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 5V19L19 12L8 5Z" fill="white" />
        </svg>
        <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 19H10V5H6V19ZM14 5V19H18V5H14Z" fill="white" />
        </svg>
      </button>
      <div class="flex flex-col">
        <span class="font-mono text-lime text-xs font-bold tracking-[0.1em]">{{ fontStore.isAnimating ? 'ANIMATING' : 'PAUSED' }}</span>
        <span class="font-mono text-guide text-[10px] uppercase">DNA Sequence Playback</span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()
</script>
