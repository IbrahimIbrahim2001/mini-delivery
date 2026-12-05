import { Suspense } from "react"
import { OrderDetails } from "@/components/orders/order-details"

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <Suspense fallback={null}>
      <OrderDetails id={id} />
    </Suspense>
  )
}
