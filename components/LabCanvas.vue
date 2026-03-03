<template>
  <div class="relative w-full h-full flex items-center justify-center overflow-hidden lab-canvas-root">
    <!-- Horizontal guide lines -->
    <svg class="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <!-- Ascender -->
      <line
        x1="0" :y1="ascenderY" x2="100%" :y2="ascenderY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6" opacity="0.5"
      />
      <!-- Cap Height -->
      <line
        x1="0" :y1="capHeightY" x2="100%" :y2="capHeightY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6" opacity="0.5"
      />
      <!-- X-height -->
      <line
        x1="0" :y1="xheightY" x2="100%" :y2="xheightY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6"
      />
      <!-- Baseline -->
      <line
        x1="0" :y1="baselineY" x2="100%" :y2="baselineY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6"
      />
      <!-- Descender -->
      <line
        x1="0" :y1="descenderY" x2="100%" :y2="descenderY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6" opacity="0.5"
      />

      <!-- Guide labels -->
      <text :x="8" :y="ascenderY - 6" fill="#666666" opacity="0.6" font-family="Roboto Mono, monospace" font-size="10">ASCENDER</text>
      <text :x="8" :y="capHeightY - 6" fill="#666666" opacity="0.6" font-family="Roboto Mono, monospace" font-size="10">CAP HEIGHT</text>
      <text :x="8" :y="xheightY - 6" fill="#666666" font-family="Roboto Mono, monospace" font-size="11">X-HEIGHT</text>
      <text :x="8" :y="baselineY - 6" fill="#666666" font-family="Roboto Mono, monospace" font-size="11">BASELINE</text>
      <text :x="8" :y="descenderY - 6" fill="#666666" opacity="0.6" font-family="Roboto Mono, monospace" font-size="10">DESCENDER</text>
    </svg>

    <!-- Central specimen character using true variable font settings -->
    <div
      class="select-none leading-none flex items-center justify-center"
      :style="{
        color: '#FFFFFF',
        opacity: fontStore.characterOpacity,
        fontSize: charSize + 'px',
        fontFamily: '\'Roboto Flex\', sans-serif',
        fontVariationSettings: fontStore.fontVariationSettings,
        transition: fontStore.isAnimating ? 'none' : 'font-variation-settings 0.1s ease, opacity 0.3s ease'
      }"
    >
      {{ fontStore.character }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()

const containerWidth = ref(800)
const containerHeight = ref(700)

const charSize = computed(() => Math.min(containerWidth.value, containerHeight.value) * 0.65)

// Guide lines: calculated proportionally to UPM matches in LabStats
const baselineY = computed(() => containerHeight.value * 0.72)
const ascenderY = computed(() => baselineY.value - charSize.value * 0.75)
const capHeightY = computed(() => baselineY.value - charSize.value * 0.70)
const xheightY = computed(() => baselineY.value - charSize.value * 0.52)
const descenderY = computed(() => baselineY.value + charSize.value * 0.25)

// Track container size for responsive rendering
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  const el = document.querySelector('.lab-canvas-root') as HTMLElement
  if (el) {
    containerWidth.value = el.clientWidth
    containerHeight.value = el.clientHeight
    resizeObserver = new ResizeObserver(([entry]) => {
      containerWidth.value = entry.contentRect.width
      containerHeight.value = entry.contentRect.height
    })
    resizeObserver.observe(el)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>
