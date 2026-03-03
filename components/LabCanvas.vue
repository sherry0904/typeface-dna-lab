<template>
  <div class="relative w-full h-full flex items-center justify-center overflow-hidden">
    <!-- Horizontal guide lines -->
    <svg class="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
      <!-- Baseline -->
      <line
        x1="0" :y1="baselineY" x2="100%" :y2="baselineY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6"
      />
      <!-- X-height -->
      <line
        x1="0" :y1="xheightY" x2="100%" :y2="xheightY"
        stroke="#555555" stroke-width="1" stroke-dasharray="6 6"
      />
      <!-- Guide labels -->
      <text :x="8" :y="baselineY - 6" fill="#666666" font-family="Roboto Mono, monospace" font-size="11">BASELINE</text>
      <text :x="8" :y="xheightY - 6" fill="#666666" font-family="Roboto Mono, monospace" font-size="11">X-HEIGHT</text>

      <!-- Central specimen character -->
      <text
        :x="centerX"
        :y="centerY"
        text-anchor="middle"
        dominant-baseline="middle"
        :font-weight="fontStore.weight"
        font-family="Inter, sans-serif"
        :font-size="charSize"
        fill="white"
        :fill-opacity="fontStore.characterOpacity"
        :style="{ transition: 'font-weight 0.3s ease, fill-opacity 0.3s ease' }"
      >永</text>

      <!-- Anchor point circles on glyph skeleton -->
      <g v-for="(pt, i) in anchorPoints" :key="i">
        <circle
          :cx="pt.x"
          :cy="pt.y"
          r="5"
          fill="#CCFF00"
          opacity="0.9"
        />
        <!-- Handle lines -->
        <line
          v-if="pt.handle"
          :x1="pt.x" :y1="pt.y"
          :x2="pt.handle.x" :y2="pt.handle.y"
          stroke="#CCFF00" stroke-width="1" opacity="0.4"
        />
        <circle
          v-if="pt.handle"
          :cx="pt.handle.x"
          :cy="pt.handle.y"
          r="3"
          fill="none"
          stroke="#CCFF00"
          stroke-width="1"
          opacity="0.5"
        />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()

const containerWidth = ref(800)
const containerHeight = ref(700)

const centerX = computed(() => containerWidth.value / 2)
const centerY = computed(() => containerHeight.value / 2)
const charSize = computed(() => Math.min(containerWidth.value, containerHeight.value) * 0.65)

// Guide lines: proportional to container height
const baselineY = computed(() => containerHeight.value * 0.72)
const xheightY = computed(() => containerHeight.value * 0.42)

// Anchor points on '永' skeleton - proportional to container centre
const anchorPoints = computed(() => {
  const cx = centerX.value
  const cy = centerY.value
  const s = charSize.value / 600 // scale factor relative to design size

  return [
    // Top dot of 永
    { x: cx, y: cy - s * 180, handle: { x: cx - s * 40, y: cy - s * 150 } },
    // Mid horizontal junction
    { x: cx, y: cy - s * 40, handle: { x: cx + s * 60, y: cy - s * 20 } },
    // Left descender tip
    { x: cx - s * 140, y: cy + s * 160, handle: { x: cx - s * 170, y: cy + s * 200 } },
    // Right descender tip
    { x: cx + s * 150, y: cy + s * 140, handle: { x: cx + s * 180, y: cy + s * 170 } },
    // Bottom central terminus
    { x: cx, y: cy + s * 220, handle: null },
  ]
})

// Track container size for responsive anchor points
let resizeObserver: ResizeObserver | null = null
const canvasEl = ref<HTMLElement | null>(null)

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
