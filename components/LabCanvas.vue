<template>
  <div ref="canvasRef" class="relative w-full h-full flex items-center justify-center overflow-hidden">
    <!-- Subtle guide lines (pastel style) -->
    <svg class="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" :y1="ascenderY" x2="100%" :y2="ascenderY"
        stroke="#E8D6C4" stroke-width="1" stroke-dasharray="6 6" opacity="0.6"
      />
      <line x1="0" :y1="capHeightY" x2="100%" :y2="capHeightY"
        stroke="#E8D6C4" stroke-width="1" stroke-dasharray="6 6" opacity="0.6"
      />
      <line x1="0" :y1="xheightY" x2="100%" :y2="xheightY"
        stroke="#D4BFA8" stroke-width="1" stroke-dasharray="6 6" opacity="0.7"
      />
      <line x1="0" :y1="baselineY" x2="100%" :y2="baselineY"
        stroke="#D4BFA8" stroke-width="1" stroke-dasharray="6 6" opacity="0.7"
      />
      <line x1="0" :y1="descenderY" x2="100%" :y2="descenderY"
        stroke="#E8D6C4" stroke-width="1" stroke-dasharray="6 6" opacity="0.6"
      />

      <!-- Guide labels (pastel muted) -->
      <text :x="12" :y="ascenderY - 6" fill="#C4A882" opacity="0.7" font-family="Roboto Mono, monospace" font-size="9">ASCENDER</text>
      <text :x="12" :y="capHeightY - 6" fill="#C4A882" opacity="0.7" font-family="Roboto Mono, monospace" font-size="9">CAP HEIGHT</text>
      <text :x="12" :y="xheightY - 6" fill="#C4A882" opacity="0.8" font-family="Roboto Mono, monospace" font-size="9">X-HEIGHT</text>
      <text :x="12" :y="baselineY - 6" fill="#C4A882" opacity="0.8" font-family="Roboto Mono, monospace" font-size="9">BASELINE</text>
      <text :x="12" :y="descenderY - 6" fill="#C4A882" opacity="0.7" font-family="Roboto Mono, monospace" font-size="9">DESCENDER</text>
    </svg>

    <!-- Central specimen character -->
    <div
      class="select-none leading-none flex items-center justify-center"
      :style="{
        color: characterColor,
        opacity: fontStore.characterOpacity,
        fontSize: charSize + 'px',
        fontFamily: '\'Roboto Flex\', sans-serif',
        fontVariationSettings: fontStore.fontVariationSettings,
        transition: fontStore.isAnimating ? 'none' : 'font-variation-settings 0.15s ease-out, opacity 0.3s ease, color 0.5s ease'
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
const canvasRef = ref<HTMLElement | null>(null)

const containerWidth = ref(800)
const containerHeight = ref(700)

const charSize = computed(() => Math.min(containerWidth.value, containerHeight.value) * 0.6)

// Character color shifts based on axis values — from peach to babyblue
const characterColor = computed(() => {
  // Map weight (100-1000) to a hue shift between warm and cool pastel
  const weightRatio = (fontStore.weight - 100) / 900
  const r = Math.round(255 - weightRatio * 100)
  const g = Math.round(174 + weightRatio * 36)
  const b = Math.round(157 + weightRatio * 93)
  return `rgb(${r}, ${g}, ${b})`
})

// Guide lines: calculated proportionally
const baselineY = computed(() => containerHeight.value * 0.72)
const ascenderY = computed(() => baselineY.value - charSize.value * 0.75)
const capHeightY = computed(() => baselineY.value - charSize.value * 0.70)
const xheightY = computed(() => baselineY.value - charSize.value * 0.52)
const descenderY = computed(() => baselineY.value + charSize.value * 0.25)

// Track container size for responsive rendering
let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  const el = canvasRef.value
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
