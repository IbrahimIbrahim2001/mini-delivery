import { OrdersTable } from "@/components/dashboard/orders-table"

export default function OrdersPage() {
  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <h1 className="mb-4 text-xl font-semibold">الطلبات</h1>
      <OrdersTable />
    </div>
  )
}
