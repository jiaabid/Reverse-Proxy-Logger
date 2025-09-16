import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import DataTable, { Column } from "@/components/data/DataTable"

type LogRow = {
  method: string
  path: string
  status?: number
  durationMs?: number
  ts?: string
  createdAt?: string
}

export default function LogsPage() {
  const [rows, setRows] = useState<LogRow[]>([])
  const [q, setQ] = useState("")
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    try { const res = await api.get("/logs", { params: { q } }); setRows(res.data.items || []) }
    finally { setLoading(false) }
  }

  useEffect(()=>{ load() }, [])

  const columns: Column<LogRow>[] = [
    { header: "Method", cell: (r)=> <span className="px-2 py-1 rounded-full border text-xs">{r.method}</span> },
    { header: "Path", cell: (r)=> <span className="font-medium">{r.path}</span> },
    { header: "Status", cell: (r)=> r.status ?? "-" },
    { header: "Latency", cell: (r)=> r.durationMs != null ? `${r.durationMs} ms` : "-" },
    { header: "Time", cell: (r)=> new Date(r.ts || r.createdAt || Date.now()).toLocaleString() },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request Logs</CardTitle>
        <CardDescription>Filter by path substring.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <Input placeholder="search path" value={q} onChange={e=>setQ(e.target.value)} />
          <Button onClick={load} disabled={loading}>{loading ? "Loading..." : "Search"}</Button>
        </div>
        <DataTable columns={columns} rows={rows} />
      </CardContent>
    </Card>
  )
}
