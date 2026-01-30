import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useCustomers } from "@/hooks/useCustomers"
import { useUI } from "@/store/ui.store"
import type { Customer } from "@/types/customer"
import { useState } from "react"

const STATUS_STYLES: Record<Customer["status"], string> = {
  Open: "bg-[#EEF2FF] text-[#4F46E5]",
  Paid: "bg-[#ECFDF5] text-[#047857]",
  Due: "bg-[#FEF2F2] text-[#B91C1C]",
  Inactive: "bg-[#F1F5F9] text-[#475569]",
}

export function CustomerTable() {
  const { data = [] } = useCustomers()
  const { selected, setSelected, search } = useUI()
  const [rowsPerPage, setRowsPerPage] = useState(10)

  const filteredData = data.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  )

  const allSelected =
    filteredData.length > 0 &&
    selected.length === filteredData.length

  const toggleAll = () =>
    setSelected(allSelected ? [] : filteredData.map((c) => c.id))

  const toggleOne = (id: string) =>
    setSelected(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id]
    )

  if (!filteredData.length) {
    return (
      <div className="rounded-md border bg-white py-12 text-center text-sm text-slate-500">
        No Data Found
      </div>
    )
  }

  return (
    <div className="rounded-md border bg-white overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="h-10 bg-slate-50">
            <TableHead className="w-12">
              <Checkbox checked={allSelected} onCheckedChange={toggleAll} />
            </TableHead>
            <TableHead className="text-[11px] uppercase text-slate-500">
              Name
            </TableHead>
            <TableHead className="text-[11px] uppercase text-slate-500">
              Description
            </TableHead>
            <TableHead className="text-[11px] uppercase text-slate-500">
              Status
            </TableHead>
            <TableHead className="text-right text-[11px] uppercase text-slate-500">
              Rate
            </TableHead>
            <TableHead className="text-right text-[11px] uppercase text-slate-500">
              Balance
            </TableHead>
            <TableHead className="text-right text-[11px] uppercase text-slate-500 pr-6">
              Deposit
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filteredData.slice(0, rowsPerPage).map((c) => {
            const isSelected = selected.includes(c.id)

            return (
              <TableRow
                key={c.id}
                className={`h-12 ${
                  isSelected ? "bg-indigo-50/60" : "hover:bg-slate-50"
                }`}
              >
                <TableCell>
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={() => toggleOne(c.id)}
                  />
                </TableCell>

                <TableCell className="font-medium text-slate-900">
                  {c.name}
                </TableCell>

                <TableCell className="text-sm text-slate-500">
                  {c.description}
                </TableCell>

                <TableCell>
                  <Badge
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[c.status]}`}
                  >
                    {c.status}
                  </Badge>
                </TableCell>

                {/* Rate */}
                <TableCell className="text-right">
                  <div className="text-sm font-medium text-slate-700">
                    ${c.rate.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-400">CAD</div>
                </TableCell>

                {/* Balance */}
                <TableCell className="text-right">
                  <div
                    className={`text-sm font-medium ${
                      c.balance < 0 ? "text-red-500" : "text-emerald-600"
                    }`}
                  >
                    ${c.balance.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-400">CAD</div>
                </TableCell>

                {/* Deposit */}
                <TableCell className="text-right pr-6">
                  <div className="text-sm font-medium text-slate-700">
                    ${c.deposit.toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-400">CAD</div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t px-4 py-2 text-sm text-slate-600">
        <span>
          1–{Math.min(rowsPerPage, filteredData.length)} of{" "}
          {filteredData.length}
        </span>

        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <Select
            value={String(rowsPerPage)}
            onValueChange={(v) => setRowsPerPage(Number(v))}
          >
            <SelectTrigger className="h-8 w-16">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 20, 30].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
