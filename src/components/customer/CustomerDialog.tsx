import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useCustomers } from "@/hooks/useCustomers"
import { useUI } from "@/store/ui.store"
import type { Customer, Status } from "@/types/customer"
import { useEffect, useState } from "react"
import { nanoid } from "nanoid"

const STATUSES: Status[] = ["Open", "Paid", "Due", "Inactive"]

const EMPTY_FORM: Omit<Customer, "id"> = {
  name: "",
  description: "",
  status: "Open",
  rate: 0,
  balance: 0,
  deposit: 0,
}

export function CustomerDialog() {
  const { data = [], save } = useCustomers()
  const { dialogOpen, editId, mode, close } = useUI()

  const editingCustomer = data.find((c) => c.id === editId)

  const [form, setForm] = useState<Omit<Customer, "id">>(EMPTY_FORM)

  /* Reset */
  useEffect(() => {
    if (mode === "create") {
      setForm(EMPTY_FORM)
    }

    if (mode !== "create" && editingCustomer) {
      const { id, ...rest } = editingCustomer
      setForm(rest)
    }
  }, [mode, editingCustomer])

  const update = (key: keyof typeof form, value: any) =>
    setForm((p) => ({ ...p, [key]: value }))

  const handleSubmit = () => {
    if (!form.name || !form.description) return

    if (mode === "edit" && editingCustomer) {
      save.mutate(
        data.map((c) =>
          c.id === editingCustomer.id ? { ...c, ...form } : c
        )
      )
    }

    if (mode === "create") {
      save.mutate([...data, { id: nanoid(), ...form }])
    }

    close()
  }

  return (
    <Dialog open={dialogOpen} onOpenChange={close}>
      <DialogContent key={mode} className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "view"
              ? "Customer Details"
              : mode === "edit"
              ? "Update Customer"
              : "Add Customer"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <Input
            placeholder="Customer name"
            value={form.name}
            autoComplete="off"
            disabled={mode === "view"}
            onChange={(e) => update("name", e.target.value)}
          />

          <Input
            placeholder="Description"
            value={form.description}
            autoComplete="off"
            disabled={mode === "view"}
            onChange={(e) => update("description", e.target.value)}
          />

          <Select
            value={form.status}
            disabled={mode === "view"}
            onValueChange={(v) => update("status", v as Status)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUSES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="grid grid-cols-3 gap-2">
            <Input
              type="number"
              placeholder="Rate"
              value={form.rate}
              autoComplete="off"
              disabled={mode === "view"}
              onChange={(e) => update("rate", Number(e.target.value))}
            />
            <Input
              type="number"
              placeholder="Balance"
              value={form.balance}
              autoComplete="off"
              disabled={mode === "view"}
              onChange={(e) => update("balance", Number(e.target.value))}
            />
            <Input
              type="number"
              placeholder="Deposit"
              value={form.deposit}
              autoComplete="off"
              disabled={mode === "view"}
              onChange={(e) => update("deposit", Number(e.target.value))}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={close}>
            Close
          </Button>
          {mode !== "view" && (
            <Button onClick={handleSubmit}>
              {mode === "edit" ? "Update" : "Create"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
