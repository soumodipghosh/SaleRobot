import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, Pencil, Trash2 } from "lucide-react"
import { useCustomers } from "@/hooks/useCustomers"
import { useUI } from "@/store/ui.store"

export function Toolbar() {
  const { data = [], save } = useCustomers()
  const {
    selected,
    openCreate,
    openEdit,
    openView,
    setSelected,
    search,
    setSearch,
  } = useUI()

  const hasSelection = selected.length > 0
  const singleSelected = selected.length === 1

  const handleDelete = () => {
    save.mutate(data.filter((c) => !selected.includes(c.id)))
    setSelected([])
  }

  return (
    <div className="flex items-center justify-between gap-3">
      {/* Left */}
      {!hasSelection ? (
        <Input
          placeholder="Search by customer name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-64 text-sm"
        />
      ) : (
        <div className="flex items-center gap-2">
          {singleSelected && (
            <>
              <Button
                variant="outline"
                className="h-9 cursor-pointer"
                onClick={() => openView(selected[0])}
              >
                <Eye className="mr-2 h-4 w-4" />
                View
              </Button>

              <Button
                variant="outline"
                className="h-9 cursor-pointer"
                onClick={() => openEdit(selected[0])}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </>
          )}

          <Button
            variant="ghost"
            className="h-9 cursor-pointer text-red-600 hover:bg-red-50"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Right */}
      {!hasSelection && (
        <Button
          onClick={openCreate}
          className="h-9 bg-indigo-600 px-4 text-sm text-white hover:bg-indigo-700 cursor-pointer"
        >
          + Add customer
        </Button>
      )}
    </div>
  )
}
