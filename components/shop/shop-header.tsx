"use client"

import Link from "next/link"
import { RiShoppingCart2Line, RiUser3Line } from "@remixicon/react"
import { buttonVariants } from "@/components/ui/button"
import { useCartStore, selectCartCount } from "@/stores/cart-store"
import { cn } from "@/lib/utils"

export function ShopHeader({ userName }: { userName: string }) {
  const count = useCartStore(selectCartCount)

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur">
      <span className="flex items-center gap-2 text-sm font-medium">
        <RiUser3Line className="size-4 text-muted-foreground" />
        {userName}
      </span>
      <Link
        href="/checkout"
        aria-label="السلة"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "relative"
        )}
      >
        <RiShoppingCart2Line className="size-5" />
        {count > 0 && (
          <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
            {count}
          </span>
        )}
      </Link>
    </header>
  )
}
