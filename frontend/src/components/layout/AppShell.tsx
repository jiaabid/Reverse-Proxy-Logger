import { ReactNode, useEffect } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"


export default function AppShell({ children }: { children: ReactNode }) {
  const { ensureAuth } = useAuth()
  const navigate = useNavigate()
  useEffect(() => { ensureAuth().catch(() => navigate("/login")) }, [])
  const { logout: LogOut } = useAuth();
  const logout = async() => {
    try {
      await LogOut();
       navigate("/login")
    } catch {
      //add the toaster for error
     }
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    "px-3 py-2 rounded-xl border " + (isActive ? "bg-blue-600 text-white border-blue-600" : "bg-white")

  return (
    <div className="min-h-screen p-6 bg-[linear-gradient(180deg,#f8fafc,white)]">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Reverse Proxy Logger</h1>
          <nav className="flex gap-2">
            <NavLink to="/app/users" className={linkClass}>Users</NavLink>
            <NavLink to="/app/logs" className={linkClass}>Logs</NavLink>
            <NavLink to="#" onClick={logout} className={linkClass}>Logout</NavLink>
          </nav>
        </header>
        <main>{children}</main>
      </div>
    </div>
  )
}
