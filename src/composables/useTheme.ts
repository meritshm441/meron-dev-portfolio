import { ref, watch } from 'vue'

/* Light is the default for everyone; dark is an explicit choice that is
   remembered. The OS colour-scheme preference is deliberately not followed:
   the paper-and-ink look is the site's identity, and dark is the variant. */
export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'ht:theme'

function read(): Theme {
  try {
    if (localStorage.getItem(STORAGE_KEY) === 'dark') return 'dark'
  } catch {
    /* private mode: fall through to light */
  }
  return 'light'
}

// Module-level so every toggle instance shares one source of truth.
const theme = ref<Theme>(typeof window === 'undefined' ? 'light' : read())

function apply(next: Theme): void {
  const root = document.documentElement
  if (next === 'dark') root.setAttribute('data-theme', 'dark')
  else root.removeAttribute('data-theme')
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', next === 'dark' ? '#0f1113' : '#f5f3ee')
}

if (typeof window !== 'undefined') {
  apply(theme.value)
  watch(theme, (next) => {
    apply(next)
    try {
      if (next === 'dark') localStorage.setItem(STORAGE_KEY, 'dark')
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* non-fatal */
    }
  })
}

export function useTheme() {
  function toggle(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggle }
}
