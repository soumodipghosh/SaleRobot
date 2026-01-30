import { create } from "zustand"

type Mode = "create" | "edit" | "view"

interface UIState {
  selected: string[]
  dialogOpen: boolean
  editId?: string
  mode: Mode
  search: string

  setSelected: (ids: string[]) => void
  setSearch: (value: string) => void

  openCreate: () => void
  openEdit: (id: string) => void
  openView: (id: string) => void
  close: () => void
}

export const useUI = create<UIState>((set) => ({
  selected: [],
  dialogOpen: false,
  editId: undefined,
  mode: "create",
  search: "",

  setSelected: (ids) => set({ selected: ids }),
  setSearch: (value) => set({ search: value }),

  openCreate: () =>
    set({ dialogOpen: true, editId: undefined, mode: "create" }),

  openEdit: (id) =>
    set({ dialogOpen: true, editId: id, mode: "edit" }),

  openView: (id) =>
    set({ dialogOpen: true, editId: id, mode: "view" }),

  close: () =>
    set({ dialogOpen: false, editId: undefined, mode: "create" }),
}))
