// // Referenced from https://github.com/rose-pine/vscode/blob/main/pinecone.config.js

import { colorish, defineConfig } from 'pinecone-cli'

import paletteRoles from './palette.js'

const palette = {}
const variants = ['darkDefault', 'dark', 'magic']

Object.keys(paletteRoles).map((role) => {
  const currentRole = paletteRoles[role];

  palette[role] = {}
  palette[`${role}/50`] = {}
  palette[`${role}/15`] = {}

  for (const variant of variants) {
    palette[role][variant] = currentRole[variant]
    palette[`${role}/50`][variant] = colorish(currentRole[variant], 0.5)
    palette[`${role}/15`][variant] = colorish(currentRole[variant], 0.15)
  }
})

export default defineConfig({
  options: {
    source: './themes/_pinecone-color-theme.json',
    output: './themes',
    prefix: '$',
  },
  variants: {
    darkDefault: {
      name: 'Benty',
      type: 'dark',
    },
    dark: {
      name: 'Benty Dark',
      type: 'dark',
    },
    magic: {
      name: 'Benty Magic',
      type: 'dark',
    },
  },
  colors: {
    shadow: colorish(palette.panel, 0.3),
    transparent: '#0000',

    onPrimary: {
      ...palette.base,
      magic: '#FFFFFF',
    },
    primary: {
      ...palette.lightgreen,
      magic: '#585BC1',
    },
    primaryHover: {
      ...colorish(palette.lightgreen, 0.9),
      magic: '#4F52A9',
    },

    onSecondary: palette.base,
    secondary: palette.purple,
    secondaryHover: colorish(palette.purple, 0.9),

    ...palette,
  },
})
