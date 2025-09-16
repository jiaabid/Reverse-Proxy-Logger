import * as React from "react"
import { cn } from "@/lib/utils"
export function Table({ className, ...props }: React.HTMLAttributes<HTMLTableElement>){ return <table className={cn("w-full caption-bottom text-sm", className)} {...props} /> }
export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>){ return <thead {...props} /> }
export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>){ return <tbody className="divide-y" {...props} /> }
export function TR(props: React.HTMLAttributes<HTMLTableRowElement>){ return <tr {...props} /> }
export function TH({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>){ return <th className={cn("h-10 px-4 text-left align-middle font-medium text-muted-foreground", className)} {...props} /> }
export function TD({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>){ return <td className={cn("p-4 align-middle", className)} {...props} /> }
