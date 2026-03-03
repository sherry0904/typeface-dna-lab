<template>
  <main class="relative min-h-screen bg-charcoal flex flex-col items-center justify-center overflow-hidden">
    <!-- Background grain -->
    <div class="absolute inset-0 opacity-[0.08]">
      <img src="/bg-grain.png" alt="" class="w-full h-full object-cover" aria-hidden="true" />
    </div>

    <!-- Glow orb -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-lime/5 blur-3xl pointer-events-none" />

    <div class="relative z-10 flex flex-col items-center gap-10 text-center px-8">
      <!-- Eyebrow -->
      <p class="font-mono text-lime text-xs tracking-[0.3em] uppercase">Typeface DNA Lab — v2.0</p>

      <!-- Main headline -->
      <h1 class="font-sans font-black text-snow leading-none tracking-tight"
          style="font-size: clamp(5rem, 15vw, 14rem);">
        BEYOND<br />TYPE
      </h1>

      <!-- Subtitle -->
      <p class="font-mono text-snow/40 text-sm tracking-widest max-w-md">
        Dissect the anatomy of a glyph. Control every axis. See it everywhere.
      </p>

      <!-- Ghost CTA -->
      <NuxtLink
        to="/lab"
        class="mt-4 px-12 py-4 border-2 border-lime text-lime font-mono text-base tracking-[0.2em] uppercase
               hover:bg-lime hover:text-charcoal transition-all duration-300 shadow-lime-glow
               focus:outline-none focus:ring-2 focus:ring-lime focus:ring-offset-2 focus:ring-offset-charcoal"
        id="enter-lab-btn"
      >
        Enter Lab →
      </NuxtLink>
    </div>

    <!-- Bottom footer -->
    <footer class="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-guide text-[10px] tracking-widest uppercase">
      Electric Lime · Deep Charcoal · Roboto Flex · Roboto Mono
    </footer>
  </main>
</template>

<script setup lang="ts">
useHead({
  title: 'Typeface DNA Lab — Beyond Type',
})
</script>
