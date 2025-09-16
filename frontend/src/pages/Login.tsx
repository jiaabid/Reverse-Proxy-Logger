import { useState } from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/useAuth"
import { useNavigate } from "react-router-dom"

export default function LoginPage() {
  const [email, setEmail] = useState("admin@example.com")
  const [password, setPassword] = useState("admin123")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async () => {
    setLoading(true); setError(null)
    try { await login(email, password); navigate("/app/users") }
    catch (e:any) { setError(e?.message || "Login failed") }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use test credentials to access the dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <Input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <Button onClick={onSubmit} disabled={loading}>{loading ? "Signing in..." : "Login"}</Button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </CardContent>
      </Card>
    </div>
  )
}
