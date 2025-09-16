import { createContext, useContext, useState } from "react"
import { api } from "@/lib/api"

type Ctx = {
  isAuthed: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  ensureAuth: () => Promise<void>
}
const AuthContext = createContext<Ctx>({ isAuthed: false, login: async () => { }, ensureAuth: async () => { }, logout: async () => { } })

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthed, setAuthed] = useState(false)

  async function login(email: string, password: string) {
    try { await api.post("/register", { email, password }) } catch { }
    await api.post("/login", { email, password })
    setAuthed(true)
  }
  async function ensureAuth() {
    try { await api.get("/logs", { params: { limit: 1 } }); setAuthed(true) }
    catch (e) { setAuthed(false); throw e }
  }
  async function logout() {
    try {
      await api.post("/logout");
      setAuthed(false)
    } catch (e) { setAuthed(false); throw e }
  }
  return <AuthContext.Provider value={{ isAuthed, login, ensureAuth,logout }}>{children}</AuthContext.Provider>
}
export function useAuth() { return useContext(AuthContext) }
