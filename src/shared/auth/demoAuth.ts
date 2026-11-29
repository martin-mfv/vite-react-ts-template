import type { AuthClient, AuthState } from './types'

const STORAGE_KEY = 'demo-auth-user'

/**
 * Xác thực GIẢ để template chạy được khi chưa có backend: nhập email nào cũng đăng nhập được,
 * lưu trong sessionStorage. KHÔNG dùng cho production.
 */
export function createDemoAuth(
  storage: Storage | undefined = globalThis.sessionStorage,
): AuthClient {
  const listeners = new Set<() => void>()
  let state: AuthState = readState()

  function readState(): AuthState {
    const email = storage?.getItem(STORAGE_KEY)
    return email ? { status: 'authenticated', user: { id: email, email } } : { status: 'anonymous' }
  }

  function update() {
    state = readState()
    listeners.forEach((listener) => listener())
  }

  return {
    getState: () => state,
    async signIn(email) {
      storage?.setItem(STORAGE_KEY, email)
      update()
    },
    async signOut() {
      storage?.removeItem(STORAGE_KEY)
      update()
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

/** Dùng khi prerender: luôn là khách chưa đăng nhập. */
export const anonymousAuth: AuthClient = {
  getState: () => ({ status: 'anonymous' }),
  signIn: async () => {},
  signOut: async () => {},
  subscribe: () => () => {},
}
