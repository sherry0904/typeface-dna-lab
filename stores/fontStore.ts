import { defineStore } from 'pinia'

export const useFontStore = defineStore('font', {
  state: () => ({
    weight: 400,
    width: 100,
    opticalSize: 16,
  }),
  getters: {
    weightLabel: (state) => `${state.weight}`,
    widthLabel: (state) => `${state.width}%`,
    opticalSizeLabel: (state) => `${state.opticalSize}pt`,
    // SVG font-weight as CSS string
    svgFontWeight: (state) => `${state.weight}`,
    // Derived contrast ratio indicator
    characterOpacity: (state) => Math.min(0.95, 0.6 + (state.weight / 900) * 0.35),
  },
  actions: {
    setWeight(value: number) {
      this.weight = Math.min(900, Math.max(100, value))
    },
    setWidth(value: number) {
      this.width = Math.min(200, Math.max(50, value))
    },
    setOpticalSize(value: number) {
      this.opticalSize = Math.min(144, Math.max(6, value))
    },
  },
})
