import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { storage } from "../lib/storage"
import type { Customer } from "../types/customer"

export function useCustomers() {
  const qc = useQueryClient()

  const query = useQuery({
    queryKey: ["customers"],
    queryFn: storage.get,
  })

  const save = useMutation({
    mutationFn: async (data: Customer[]) => {
      storage.set(data)
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["customers"] })
    },
  })

  return { ...query, save }
}
