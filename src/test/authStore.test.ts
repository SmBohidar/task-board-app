import { describe, it, expect, beforeEach } from "vitest";
import { useAuthStore } from "@/store/authStore";
import { STORAGE_KEYS } from "@/utils/storage";

describe("authStore", () => {
  beforeEach(() => {
    // Reset store state before each test
    useAuthStore.setState({ isAuthenticated: false, rememberMe: false });
    // Clear storage
    sessionStorage.clear();
    localStorage.clear();
  });

  it("should start with user not authenticated", () => {
    const { isAuthenticated } = useAuthStore.getState();
    expect(isAuthenticated).toBe(false);
  });

  it("should authenticate user on login", () => {
    const { login } = useAuthStore.getState();
    login(false);
    
    const { isAuthenticated } = useAuthStore.getState();
    expect(isAuthenticated).toBe(true);
  });

  it("should set rememberMe flag when login with remember=true", () => {
    const { login } = useAuthStore.getState();
    login(true);
    
    const { rememberMe } = useAuthStore.getState();
    expect(rememberMe).toBe(true);
  });

  it("should clear authentication on logout", () => {
    const { login, logout } = useAuthStore.getState();
    
    // First login
    login(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    
    // Then logout
    logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
  });

  it("should persist to localStorage when rememberMe is true", () => {
    const { login } = useAuthStore.getState();
    login(true);
    
    const stored = localStorage.getItem(STORAGE_KEYS.AUTH);
    expect(stored).toBe("true");
  });
});
