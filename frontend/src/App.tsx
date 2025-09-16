import { Routes, Route, Navigate } from "react-router-dom"
import LoginPage from "@/pages/Login"
import UsersPage from "@/pages/Users"
import LogsPage from "@/pages/Logs"
import AppShell from "@/components/layout/AppShell"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/app/users" element={<AppShell><UsersPage/></AppShell>} />
      <Route path="/app/logs" element={<AppShell><LogsPage/></AppShell>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
