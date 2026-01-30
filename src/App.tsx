import { Toolbar } from "./components/customer/Toolbar"
import { CustomerTable } from "./components/customer/CustomerTable"
import { CustomerDialog } from "./components/customer/CustomerDialog"

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-4">
        <Toolbar />
        <CustomerTable />
        <CustomerDialog />
      </div>
    </div>
  )
}
