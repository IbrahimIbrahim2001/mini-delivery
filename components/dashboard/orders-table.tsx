"use client"

import { useState } from "react"
import { OrderStatusSelect } from "@/components/dashboard/order-status-select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  selectOrders,
  useOrderStore,
  type OrderStatus,
} from "@/stores/order-store"
import Link from "next/link"

const STATUS_FILTERS: { value: OrderStatus | "all"; label: string }[] = [
  { value: "all", label: "الكل" },
  { value: "pending", label: "قيد الانتظار" },
  { value: "delivering", label: "قيد التوصيل" },
  { value: "done", label: "مكتمل" },
  { value: "cancelled", label: "ملغي" },
]

export function OrdersTable() {
  const orders = useOrderStore(selectOrders)
  const [filter, setFilter] = useState<OrderStatus | "all">("all")

  if (orders.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        لا توجد طلبات بعد
      </p>
    )
  }

  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter)

  return (
    <div className="space-y-4">
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList>
          {STATUS_FILTERS.map((item) => (
            <TabsTrigger key={item.value} value={item.value}>
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filteredOrders.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          لا توجد طلبات بهذه الحالة
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>الطلب</TableHead>
              <TableHead>العميل</TableHead>
              <TableHead>الهاتف</TableHead>
              <TableHead>العنوان</TableHead>
              <TableHead>المنتجات</TableHead>
              <TableHead>الإجمالي</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>التاريخ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-mono text-xs">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="text-primary underline underline-offset-4 hover:underline"
                  >
                    {order.id.slice(0, 8)}
                  </Link>
                </TableCell>
                <TableCell>{order.customer.name}</TableCell>
                <TableCell dir="ltr">{order.customer.phone}</TableCell>
                <TableCell>
                  <span className="block max-w-48 truncate">
                    {order.customer.address}
                  </span>
                </TableCell>
                <TableCell>
                  {order.items.map((i) => (
                    <div key={i.productId}>{i.name}</div>
                  ))}
                </TableCell>
                <TableCell>{order.total}</TableCell>
                <TableCell>
                  <OrderStatusSelect orderId={order.id} status={order.status} />
                </TableCell>
                <TableCell>
                  {new Date(order.createdAt).toLocaleString("ar-SY-u-nu-latn", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  )
}
