<template>
  <div class="relative w-screen h-screen bg-charcoal overflow-hidden flex flex-col">
    <!-- Background grain at 10% opacity -->
    <div class="absolute inset-0 opacity-10 pointer-events-none">
      <img src="/bg-grain.png" alt="" class="w-full h-full object-cover" aria-hidden="true" />
    </div>

    <!-- Top nav bar -->
    <header class="relative z-20 flex items-center justify-between px-10 py-4 border-b border-dimgrey shrink-0">
      <NuxtLink to="/" class="font-mono text-lime text-xs tracking-widest uppercase hover:opacity-70 transition-opacity">
        ← DNA Lab
      </NuxtLink>
      <span class="font-mono text-guide text-xs tracking-wider">SPECIMEN: 永</span>
      <NuxtLink to="/insitu" class="font-mono text-lime text-xs tracking-widest uppercase hover:opacity-70 transition-opacity">
        In-Situ →
      </NuxtLink>
    </header>

    <!-- Main 3-column layout -->
    <div class="relative z-10 flex flex-1 overflow-hidden">
      <!-- Left: Stats panel (ClientOnly to prevent SSR hydration mismatch) -->
      <div class="flex items-center p-8">
        <ClientOnly>
          <LabStats />
        </ClientOnly>
      </div>

      <!-- Centre: Canvas -->
      <div class="lab-canvas-root flex-1 relative">
        <LabCanvas />
      </div>

      <!-- Right: Controls -->
      <LabControls />
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'The Lab — Typeface DNA Lab',
})
</script>
