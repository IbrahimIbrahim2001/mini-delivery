"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Order, useOrderStore, type OrderStatus } from "@/stores/order-store"

const STATUS_OPTIONS: { value: OrderStatus; label: string }[] = [
  { value: "pending", label: "قيد الانتظار" },
  { value: "delivering", label: "قيد التوصيل" },
  { value: "done", label: "مكتمل" },
  { value: "cancelled", label: "ملغي" },
]

interface OrderStatusSelectProps {
  orderId: string
  status: Order["status"]
}

export function OrderStatusSelect({ orderId, status }: OrderStatusSelectProps) {
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus)

  return (
    <Select
      items={STATUS_OPTIONS}
      value={status}
      onValueChange={(value) => {
        if (value) updateOrderStatus(orderId, value)
      }}
    >
      <SelectTrigger size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
