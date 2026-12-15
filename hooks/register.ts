import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Iceberg: cool blue-gray, dark (night) and light (day).
const { theme, problems } = makeColors({
  label: 'Iceberg',
  roles: { accent: '#84a0c6', danger: '#e27878', success: '#b4be82', warning: '#e2a478', pro: '#a093c7' },
  light: {
    roles: { accent: '#2d539e', danger: '#cc517a', success: '#668e3d', warning: '#c57339', pro: '#7759b4' },
    gray: {
      anchors: {
        'surface-0': '#dcdfe7',
        'surface-1': '#e8e9ec',
        'surface-2': '#f1f2f5',
        'surface-3': '#f1f2f5',
        'text-primary': '#262a3f',
        'text-secondary': '#444b71',
        'text-muted': '#59607f',
      },
    },
    git: {
      added: '#668e3d',
      removed: '#cc517a',
      modified: '#c57339',
      merged: '#7759b4',
      closed: '#cc517a',
      conflicting: '#c57339',
      draft: '#59607f',
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#161821',
        'surface-1': '#1b1e2d',
        'surface-2': '#1e2132',
        'surface-3': '#222740',
        'text-primary': '#c6c8d1',
        'text-secondary': '#a3a6b5',
        'text-muted': '#8a8fa8',
      },
    },
    git: {
      added: '#b4be82',
      removed: '#e27878',
      modified: '#e2a478',
      merged: '#a093c7',
      closed: '#e27878',
      conflicting: '#e2a478',
      draft: '#6b7089',
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
