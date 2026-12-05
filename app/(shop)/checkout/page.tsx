import Link from "next/link"
import { redirect } from "next/navigation"
import { RiArrowRightLine } from "@remixicon/react"
import { CheckoutClient } from "@/components/checkout/checkout-client"
import { buttonVariants } from "@/components/ui/button"
import { getCurrentUser } from "@/lib/auth"
import { cn } from "@/lib/utils"

export default async function CheckoutPage() {
  const user = await getCurrentUser()

  if (!user || user.role === "admin") redirect("/login")

  return (
    <div className="mx-auto w-full max-w-4xl p-4 md:p-6">
      <Link
        href="/"
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "mb-4 w-fit"
        )}
      >
        <RiArrowRightLine className="size-4" />
        العودة للرئيسية
      </Link>
      <CheckoutClient
        customerId={user.id}
        defaultName={user.name}
        defaultPhone={user.phone ?? ""}
      />
    </div>
  )
}
