import type { ReactNode } from 'react'

import { AuthContext } from './context'
import type { AuthClient } from './types'

export function AuthProvider({ client, children }: { client: AuthClient; children: ReactNode }) {
  return <AuthContext value={client}>{children}</AuthContext>
}
