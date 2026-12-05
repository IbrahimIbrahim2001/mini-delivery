"use client"

import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { useOrderStore } from "@/stores/order-store"
import { OrderStatusSelect } from "../dashboard/order-status-select"
import { STORE_LOCATION } from "@/lib/geo"
import { TrackingMap } from "../map/tracking-map-loader"
import { useDriverSimulation } from "@/hooks/use-driver-simulation"

interface OrderDetailsProps {
  id: string
}

export function OrderDetails({ id }: OrderDetailsProps) {
  const order = useOrderStore((s) => s.orders.find((o) => o.id === id))

  const { position, arrived } = useDriverSimulation(
    order?.location ?? STORE_LOCATION,
    order?.status === "delivering"
  )

  if (!order) {
    return (
      <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
        <p>الطلب غير موجود</p>
        <Link
          href="/admin/orders"
          className={buttonVariants({ variant: "outline" })}
        >
          العودة إلى الطلبات
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl p-4 md:p-6">
      <Link
        href="/admin/orders"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "mb-4"
        )}
      >
        العودة إلى الطلبات
      </Link>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>طلب # {order.id.slice(0, 8)}</CardTitle>
          <OrderStatusSelect orderId={order.id} status={order.status} />
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>
            {order.customer.name} • {order.customer.phone}
          </p>
          <p className="text-muted-foreground">{order.customer.address}</p>
          <ul>
            {order.items.map((item) => (
              <li key={item.productId}>
                {item.name} × {item.qty}
              </li>
            ))}
          </ul>
          <p>رسوم التوصيل: {order.deliveryFee}</p>
          <p className="font-bold">الإجمالي: {order.total}</p>
        </CardContent>
      </Card>
      {/* tracking map */}
      <div className="mt-4 space-y-2">
        <TrackingMap customer={order.location} driver={position} />
        <p className="text-sm text-muted-foreground">
          {order.status !== "delivering"
            ? "التتبع متاح عندما تكون الحالة قيد التوصيل"
            : arrived
              ? "وصل السائق"
              : "السائق في الطريق"}
        </p>
      </div>
    </div>
  )
}
