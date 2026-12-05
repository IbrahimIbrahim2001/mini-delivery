"use client"

import Link from "next/link"
import { RiAddLine, RiDeleteBinLine, RiSubtractLine } from "@remixicon/react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  selectCartCount,
  selectCartTotal,
  useCartStore,
} from "@/stores/cart-store"
import { cn } from "@/lib/utils"

export function OrderSummary({ deliveryFee }: { deliveryFee: number }) {
  const items = useCartStore((state) => state.items)
  const count = useCartStore(selectCartCount)
  const total = useCartStore(selectCartTotal)
  const increment = useCartStore((state) => state.increment)
  const decrement = useCartStore((state) => state.decrement)
  const removeItem = useCartStore((state) => state.removeItem)

  if (items.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>ملخص الطلب</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-sm text-muted-foreground">السلة فارغة</p>
          <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
            تصفح الوجبات
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>ملخص الطلب ({count})</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3"
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {item.price} × {item.quantity}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  type="button"
                  size="icon-xs"
                  variant="outline"
                  onClick={() => decrement(item.id)}
                  aria-label="تقليل الكمية"
                >
                  <RiSubtractLine />
                </Button>
                <span className="w-6 text-center text-sm">{item.quantity}</span>
                <Button
                  type="button"
                  size="icon-xs"
                  variant="outline"
                  onClick={() => increment(item.id)}
                  aria-label="زيادة الكمية"
                >
                  <RiAddLine />
                </Button>
                <Button
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  onClick={() => removeItem(item.id)}
                  aria-label="حذف من السلة"
                >
                  <RiDeleteBinLine />
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <Separator />
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">المجموع الفرعي</span>
            <span>{total}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">رسوم التوصيل</span>
            <span>{deliveryFee}</span>
          </div>
        </div>
        <Separator />
        <div className="flex items-center justify-between font-medium">
          <span>الإجمالي</span>
          <span>{Math.round((total + deliveryFee) * 100) / 100}</span>
        </div>
      </CardContent>
    </Card>
  )
}
