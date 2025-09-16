import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import DataTable, { Column } from "@/components/data/DataTable"

type User = { id: number; name: string; email: string }

export default function UsersPage() {
  const [rows, setRows] = useState<User[]>([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try {
      const res = await api.get("/users");
      setRows(res.data)
      //add store for the future
    }catch(e){
      //add the toaster for error
    }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const columns: Column<User>[] = [
    { header: "ID", cell: (r) => r.id },
    { header: "Name", cell: (r) => <span className="font-medium">{r.name}</span> },
    { header: "Email", cell: (r) => <span className="text-muted-foreground">{r.email}</span> },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users (via Proxy)</CardTitle>
        <CardDescription>Fetch from the proxy URL</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <button className="px-3 py-2 border rounded-xl" onClick={load} disabled={loading}>{loading ? "Loading..." : "Reload"}</button>
        <DataTable columns={columns} rows={rows} />
      </CardContent>
    </Card>
    //add the pagination in the future
  )
}
