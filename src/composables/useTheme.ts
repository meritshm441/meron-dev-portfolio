import { ref, watch } from 'vue'

type Theme = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'ht:theme'

function read(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    /* private mode — fall through to system */
  }
  return 'system'
}

// Module-level so every toggle instance shares one source of truth.
const theme = ref<Theme>(typeof window === 'undefined' ? 'system' : read())

function apply(next: Theme): void {
  const root = document.documentElement
  if (next === 'system') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', next)
}

if (typeof window !== 'undefined') {
  apply(theme.value)
  watch(theme, (next) => {
    apply(next)
    try {
      if (next === 'system') localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* non-fatal */
    }
  })
}

export function useTheme() {
  function resolved(): 'light' | 'dark' {
    if (theme.value !== 'system') return theme.value
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  /** Toggle flips away from whatever is currently on screen. */
  function toggle(): void {
    theme.value = resolved() === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggle, resolved }
}
