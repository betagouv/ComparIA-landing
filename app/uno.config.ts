import extractorSvelte from '@unocss/extractor-svelte'
import { defineConfig } from 'unocss'
import { presetAmphiDS } from './src/amphi-ds/preset'

export default defineConfig({
  extractors: [extractorSvelte()],
  content: {
    pipeline: {
      // The design system keeps class maps in .ts files (radio, checkbox, fields...): scan them too
      include: [/\.(svelte|html|[jt]sx?)($|\?)/]
    }
  },
  presets: [presetAmphiDS()],
  safelist: ['i-lu-dices', 'i-lu-search', 'i-lu-leaf', 'i-lu-ruler', 'i-lu-brain']
})
