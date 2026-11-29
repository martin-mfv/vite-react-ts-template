export type AuthUser = { id: string; email: string }

export type AuthState = { status: 'anonymous' } | { status: 'authenticated'; user: AuthUser }

/**
 * "Chỗ cắm" xác thực. App chỉ biết interface này, không biết bên dưới là gì.
 * Thay `createDemoAuth` bằng một implementation khác (SuperTokens, Cloudflare Access...)
 * mà không phải sửa router hay màn hình. Xem README, mục "Gắn xác thực thật".
 */
export interface AuthClient {
  getState(): AuthState
  signIn(email: string): Promise<void>
  signOut(): Promise<void>
  subscribe(listener: () => void): () => void
}
