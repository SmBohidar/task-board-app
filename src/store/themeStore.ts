import { create } from "zustand"
import { STORAGE_KEYS, safeGet, safeSet, safeRemove } from "@/utils/storage"

type Theme = "light" | "dark"

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  resetTheme: () => void
}

const getDefaultTheme = (): Theme => {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  }
  return "light"
}

// Load theme from localStorage or use system default
const getInitialTheme = (): Theme => {
  const stored = safeGet<Theme | null>(STORAGE_KEYS.THEME, null)
  if (stored === "dark" || stored === "light") {
    return stored
  }
  return getDefaultTheme()
}

function applyTheme(theme: Theme) {
  if (typeof document !== "undefined") {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }
}

// Apply initial theme immediately
const initialTheme = getInitialTheme()
applyTheme(initialTheme)

export const useThemeStore = create<ThemeState>()((set, get) => ({
  theme: initialTheme,

  setTheme: (theme: Theme) => {
    set({ theme })
    safeSet(STORAGE_KEYS.THEME, theme)
    applyTheme(theme)
  },

  toggleTheme: () => {
    const newTheme = get().theme === "dark" ? "light" : "dark"
    set({ theme: newTheme })
    safeSet(STORAGE_KEYS.THEME, newTheme)
    applyTheme(newTheme)
  },

  resetTheme: () => {
    const defaultTheme = getDefaultTheme()
    set({ theme: defaultTheme })
    safeRemove(STORAGE_KEYS.THEME)
    applyTheme(defaultTheme)
  },
}))
