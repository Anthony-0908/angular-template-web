import { definePreset } from '@primeng/themes'
import Aura from '@primeng/themes/aura'

// setting Aura as theme, and red as primary color
const Preset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{red.50}',
      100: '{red.100}',
      200: '{red.200}',
      300: '{red.300}',
      400: '{red.400}',
      500: '{red.500}',
      600: '{red.600}',
      700: '{red.700}',
      800: '{red.800}',
      900: '{red.900}',
      950: '{red.950}',
    },
  },
})

export const theme = {
  ripple: true, //enable ripple effect
  theme: {
    preset: Preset,
    options: {
      darkModeSelector: '.dark', //dark mode class selector to activate dark mode in PrimeNG Components
      cssLayer: {
        name: 'primeng',
        order: 'theme, base, primeng',
      },
    },
  },
}
