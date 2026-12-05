"use client"

import { RiShoppingCart2Line } from "@remixicon/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import type { Meal } from "@/lib/data"
import { useCartStore } from "@/stores/cart-store"

export function AddToCartButton({ meal }: { meal: Meal }) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <Button
      type="button"
      size="sm"
      onClick={() => {
        addItem(meal)
        toast.success(`أضيف ${meal.name} إلى السلة`)
      }}
    >
      <RiShoppingCart2Line />
      أضف للسلة
    </Button>
  )
}
