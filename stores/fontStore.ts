import { defineStore } from 'pinia'

export const useFontStore = defineStore('font', {
  state: () => ({
    weight: 400,
    width: 100,
    opticalSize: 16,
    grade: 0,
    slant: 0,
    character: 'G',
    isAnimating: false,
    _animationId: null as number | null
  }),
  getters: {
    weightLabel: (state) => `${state.weight}`,
    widthLabel: (state) => `${state.width}%`,
    opticalSizeLabel: (state) => `${state.opticalSize}pt`,
    gradeLabel: (state) => `${state.grade}`,
    slantLabel: (state) => `${state.slant}°`,
    characterOpacity: (state) => Math.min(0.95, 0.6 + (state.weight / 1000) * 0.35),
    fontVariationSettings: (state) => {
      return `'wght' ${state.weight}, 'wdth' ${state.width}, 'opsz' ${state.opticalSize}, 'GRAD' ${state.grade}, 'slnt' ${state.slant}`;
    }
  },
  actions: {
    setWeight(value: number) { this.weight = value },
    setWidth(value: number) { this.width = value },
    setOpticalSize(value: number) { this.opticalSize = value },
    setGrade(value: number) { this.grade = value },
    setSlant(value: number) { this.slant = value },
    setCharacter(char: string) { this.character = char },

    toggleAnimation() {
      this.isAnimating = !this.isAnimating
      if (this.isAnimating) {
        this._startAnimation()
      } else {
        this._stopAnimation()
      }
    },

    _startAnimation() {
      if (this._animationId) return
      let start: number | null = null
      const animate = (time: number) => {
        if (!start) start = time
        const progress = (time - start) / 3000 // 3 second cycle

        this.weight = Math.round(500 + 400 * Math.sin(progress * 2 * Math.PI))
        this.width = Math.round(100 + 40 * Math.sin(progress * 2 * Math.PI + Math.PI / 2))
        this.grade = Math.round(0 + 100 * Math.sin(progress * 2 * Math.PI + Math.PI))
        
        if (this.isAnimating) {
          this._animationId = requestAnimationFrame(animate)
        }
      }
      this._animationId = requestAnimationFrame(animate)
    },

    _stopAnimation() {
      if (this._animationId) {
        cancelAnimationFrame(this._animationId)
        this._animationId = null
      }
    }
  },
})
