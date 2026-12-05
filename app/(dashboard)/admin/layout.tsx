import { OrderHydrator } from "@/components/order-hydrator"
import { requireAdmin } from "@/lib/auth"
import React from "react"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  await requireAdmin()
  return (
    <>
      <OrderHydrator />
      {children}
    </>
  )
}
