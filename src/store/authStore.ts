import { create } from "zustand"
import {
  STORAGE_KEYS,
  safeGet,
  safeSet,
  safeRemove,
  sessionGet,
  sessionSet,
  sessionRemove,
} from "@/utils/storage"

interface AuthState {
  isAuthenticated: boolean
  rememberMe: boolean
  login: (remember: boolean) => void
  logout: () => void
}

// Check auth on app load from either localStorage (remember) or sessionStorage (session)
const getInitialAuth = (): { isAuthenticated: boolean; rememberMe: boolean } => {
  // Check localStorage first (remember me was checked)
  if (safeGet<boolean>(STORAGE_KEYS.AUTH, false) === true) {
    return { isAuthenticated: true, rememberMe: true }
  }
  // Check sessionStorage (remember me was NOT checked, but session is active)
  if (sessionGet<boolean>(STORAGE_KEYS.AUTH, false) === true) {
    return { isAuthenticated: true, rememberMe: false }
  }
  return { isAuthenticated: false, rememberMe: false }
}

const initialAuth = getInitialAuth()

export const useAuthStore = create<AuthState>()((set) => ({
  isAuthenticated: initialAuth.isAuthenticated,
  rememberMe: initialAuth.rememberMe,

  login: (remember: boolean) => {
    set({
      isAuthenticated: true,
      rememberMe: remember,
    })
    // Store auth based on remember me choice
    if (remember) {
      safeSet(STORAGE_KEYS.AUTH, true)
      sessionRemove(STORAGE_KEYS.AUTH)
    } else {
      sessionSet(STORAGE_KEYS.AUTH, true)
      safeRemove(STORAGE_KEYS.AUTH)
    }
  },

  logout: () => {
    set({
      isAuthenticated: false,
      rememberMe: false,
    })
    // Clear auth from both storages
    safeRemove(STORAGE_KEYS.AUTH)
    sessionRemove(STORAGE_KEYS.AUTH)
    // Tasks and Theme persist in localStorage - do NOT clear on logout
  },
}))
