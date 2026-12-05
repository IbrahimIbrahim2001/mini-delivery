"use client"

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  selectOrders,
  useOrderStore,
  type OrderStatus,
} from "@/stores/order-store"

const statusLabels: Record<OrderStatus, string> = {
  pending: "قيد الانتظار",
  delivering: "قيد التوصيل",
  done: "مكتمل",
  cancelled: "ملغي",
}

const statusVariants: Record<
  OrderStatus,
  "secondary" | "default" | "outline" | "destructive"
> = {
  pending: "secondary",
  delivering: "default",
  done: "outline",
  cancelled: "destructive",
}

export function OrdersTable() {
  const orders = useOrderStore(selectOrders)

  if (orders.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        لا توجد طلبات بعد
      </p>
    )
  }

  return (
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
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell className="font-mono text-xs">
              {order.id.slice(0, 8)}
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
              <Badge variant={statusVariants[order.status]}>
                {statusLabels[order.status]}
              </Badge>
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
  )
}
