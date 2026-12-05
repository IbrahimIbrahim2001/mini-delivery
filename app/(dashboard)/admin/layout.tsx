import { AdminHeader } from "@/components/dashboard/admin-header"
import { OrderHydrator } from "@/components/order-hydrator"
import { requireAdmin } from "@/lib/auth"
import React from "react"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireAdmin()

  return (
    <div className="flex min-h-svh flex-col">
      <OrderHydrator />
      <AdminHeader userName={user.name} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
