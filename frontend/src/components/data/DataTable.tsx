import { ReactNode } from "react"
import { Table, THead, TBody, TR, TH, TD } from "@/components/ui/table"

export type Column<T> = {
  header: string
  cell: (row: T) => ReactNode
  className?: string
}

export default function DataTable<T>({ columns, rows }: { columns: Column<T>[], rows: T[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <Table>
        <THead>
          <TR>
            {columns.map((c, i) => <TH key={i} className={c.className}>{c.header}</TH>)}
          </TR>
        </THead>
        <TBody>
          {rows.map((r, i) => (
            <TR key={i}>
              {columns.map((c, j) => <TD key={j} className={c.className}>{c.cell(r)}</TD>)}
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  )
}
