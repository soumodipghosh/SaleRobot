import type { Customer } from "@/types/customer"

const KEY = "customers"

const MOCK_DATA: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    description: "Web Development Project",
    status: "Paid",
    rate: 85,
    balance: 0,
    deposit: 500,
  },
]

export const storage = {
  get(): Customer[] {
    const raw = localStorage.getItem(KEY)

    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(MOCK_DATA))
      return MOCK_DATA
    }

    const parsed = JSON.parse(raw)

    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(KEY, JSON.stringify(MOCK_DATA))
      return MOCK_DATA
    }

    return parsed
  },

  set(data: Customer[]) {
    localStorage.setItem(KEY, JSON.stringify(data))
  },
}
