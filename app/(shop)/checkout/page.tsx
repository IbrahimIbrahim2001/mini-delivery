import { redirect } from "next/navigation"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { getCurrentUser } from "@/lib/auth"

export const instant = false

export default async function CheckoutPage() {
  const user = await getCurrentUser()

  if (!user || user.role === "admin") redirect("/login")

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 p-4 md:grid-cols-2 md:p-6">
      <CheckoutForm defaultName={user.name} defaultPhone={user.phone ?? ""} />
      <OrderSummary />
    </div>
  )
}
