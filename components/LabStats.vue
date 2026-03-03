<template>
  <aside class="flex flex-col gap-4 p-6 bg-panel/90 border border-dimgrey rounded-lg w-56 shrink-0 self-start">
    <h2 class="font-mono text-lime text-xs tracking-widest uppercase font-bold border-b border-dimgrey pb-3">
      Metrics
    </h2>

    <dl class="flex flex-col gap-3">
      <div v-for="stat in stats" :key="stat.label" class="flex flex-col gap-0.5">
        <dt class="font-mono text-guide text-[10px] tracking-widest uppercase">{{ stat.label }}</dt>
        <dd class="font-mono text-snow text-sm">{{ stat.value }}</dd>
      </div>
    </dl>

    <div class="mt-2 border-t border-dimgrey pt-4 flex flex-col gap-2">
      <div class="flex justify-between">
        <span class="font-mono text-guide text-[10px] uppercase">Units Per Em</span>
        <span class="font-mono text-snow text-[10px]">1000</span>
      </div>
      <div class="flex justify-between">
        <span class="font-mono text-guide text-[10px] uppercase">Weight</span>
        <span class="font-mono text-lime text-[10px]">{{ fontStore.weight }}</span>
      </div>
      <div class="flex justify-between">
        <span class="font-mono text-guide text-[10px] uppercase">Opt. Size</span>
        <span class="font-mono text-lime text-[10px]">{{ fontStore.opticalSizeLabel }}</span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useFontStore } from '~/stores/fontStore'

const fontStore = useFontStore()

const stats = [
  { label: 'Ascender', value: '750 u' },
  { label: 'Descender', value: '−250 u' },
  { label: 'Cap Height', value: '700 u' },
  { label: 'X-Height', value: '520 u' },
  { label: 'Baseline', value: '0 u' },
  { label: 'Line Gap', value: '0 u' },
]
</script>
