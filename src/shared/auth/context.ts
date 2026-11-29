import { createContext, use, useSyncExternalStore } from 'react'

import type { AuthClient, AuthState } from './types'

export const AuthContext = createContext<AuthClient | null>(null)

export function useAuthClient(): AuthClient {
  const client = use(AuthContext)
  if (!client) throw new Error('useAuthClient phải nằm trong <AuthProvider>')
  return client
}

/** Trạng thái đăng nhập hiện tại; component tự render lại khi đăng nhập hoặc đăng xuất. */
export function useAuth(): AuthState {
  const client = useAuthClient()
  return useSyncExternalStore(client.subscribe, client.getState, client.getState)
}
