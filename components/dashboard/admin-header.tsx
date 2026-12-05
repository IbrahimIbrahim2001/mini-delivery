"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { RiLogoutBoxRLine, RiUser3Line } from "@remixicon/react"
import { Button } from "@/components/ui/button"
import { logout } from "@/lib/actions"

export function AdminHeader({ userName }: { userName: string }) {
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
    </header>
  )
}
