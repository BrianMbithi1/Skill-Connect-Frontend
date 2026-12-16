import { GoogleOAuthProvider } from '@react-oauth/google'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'
import { GOOGLE_CLIENT_ID, TOKEN_KEY } from '../lib/config'

const AuthContext = createContext({ user: null, loading: false })

/** Where to send someone after they log in. */
export function homeFor(user) {
  if (user?.role === 'admin') return '/admin/providers'
  if (user?.role === 'provider') return user.has_provider_profile ? '/jobs' : '/my-services'
  return '/'
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)))

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }, [])

  const refresh = useCallback(async () => {
    const me = await authApi.getMe()
    setUser(me)
    return me
  }, [])

  // On page load: if a token was saved, find out who it belongs to.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return
    refresh()
      .catch(logout)
      .finally(() => setLoading(false))
  }, [refresh, logout])

  // Save the token, then load the user BEFORE returning, so pages can redirect safely.
  const acceptToken = useCallback(
    async ({ access_token }) => {
      localStorage.setItem(TOKEN_KEY, access_token)
      return refresh()
    },
    [refresh],
  )

  const value = useMemo(
    () => ({
      user,
      loading,
      refresh,
      logout,
      login: async (email, password) => acceptToken(await authApi.login(email, password)),
      register: async (data) => acceptToken(await authApi.register(data)),
      googleLogin: async (credential) => acceptToken(await authApi.googleLogin(credential)),
    }),
    [user, loading, refresh, logout, acceptToken],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function Provider({ children }) {
  const app = <AuthProvider>{children}</AuthProvider>
  return GOOGLE_CLIENT_ID ? <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>{app}</GoogleOAuthProvider> : app
}

export const useAuth = () => useContext(AuthContext)