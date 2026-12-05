"use client"

import { useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  RiLogoutBoxRLine,
  RiShoppingCart2Line,
  RiUser3Line,
} from "@remixicon/react"
import { Button, buttonVariants } from "@/components/ui/button"
import { logout } from "@/lib/actions"
import { useCartStore, selectCartCount } from "@/stores/cart-store"
import { cn } from "@/lib/utils"

export function ShopHeader({ userName }: { userName: string }) {
  const count = useCartStore(selectCartCount)
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleLogout() {
    startTransition(async () => {
      await logout()
      router.replace("/login")
      router.refresh()
    })
  }

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur">
      <span className="flex items-center gap-2 text-sm font-medium">
        <RiUser3Line className="size-4 text-muted-foreground" />
        {userName}
      </span>
      <div className="flex items-center gap-1">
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
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="تسجيل الخروج"
          onClick={handleLogout}
          disabled={isPending}
        >
          <RiLogoutBoxRLine className="size-5" />
        </Button>
      </div>
    </header>
  )
}
