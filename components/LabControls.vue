<template>
  <aside class="flex flex-col gap-10 p-10 bg-panel border-l border-dimgrey h-full w-80 shrink-0">
    <h2 class="font-mono text-lime text-lg font-bold tracking-widest">DNA_PARAMETERS</h2>

    <!-- Weight -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Weight</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.weightLabel }}</span>
      </div>
      <input
        type="range"
        min="100"
        max="900"
        step="100"
        :value="fontStore.weight"
        @input="fontStore.setWeight(Number(($event.target as HTMLInputElement).value))"
        aria-label="Font weight"
      />
      <div class="flex justify-between font-mono text-guide text-[10px]">
        <span>100</span><span>900</span>
      </div>
    </div>

    <!-- Width -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Width</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.widthLabel }}</span>
      </div>
      <input
        type="range"
        min="50"
        max="200"
        step="5"
        :value="fontStore.width"
        @input="fontStore.setWidth(Number(($event.target as HTMLInputElement).value))"
        aria-label="Font width"
      />
      <div class="flex justify-between font-mono text-guide text-[10px]">
        <span>50%</span><span>200%</span>
      </div>
    </div>

    <!-- Optical Size -->
    <div class="flex flex-col gap-3">
      <div class="flex justify-between items-baseline">
        <label class="font-mono text-snow/80 text-xs tracking-wider uppercase">Optical Size</label>
        <span class="font-mono text-lime text-xs">{{ fontStore.opticalSizeLabel }}</span>
      </div>
      <input
        type="range"
        min="6"
        max="144"
        step="2"
        :value="fontStore.opticalSize"
        @input="fontStore.setOpticalSize(Number(($event.target as HTMLInputElement).value))"
        aria-label="Optical size"
      />
      <div class="flex justify-between font-mono text-guide text-[10px]">
        <span>6pt</span><span>144pt</span>
      </div>
    </div>

    <!-- Vector playback controls -->
    <div class="mt-auto flex items-center gap-4 pt-6 border-t border-dimgrey">
      <button
        class="hover:opacity-70 transition-opacity"
        aria-label="Play"
        @click="playing = !playing"
      >
        <!-- Triangle play / double-bar pause drawn as inline SVG -->
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <template v-if="!playing">
            <polygon points="5,3 20,12 5,21" fill="white" />
          </template>
          <template v-else>
            <rect x="4" y="3" width="5" height="18" fill="white" />
            <rect x="15" y="3" width="5" height="18" fill="white" />
          </template>
        </svg>
      </button>
      <span class="font-mono text-guide text-xs">{{ playing ? 'ANIMATING' : 'PAUSED' }}</span>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()
const playing = ref(false)
</script>
