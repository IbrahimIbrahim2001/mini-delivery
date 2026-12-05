import { OrderHydrator } from "@/components/order-hydrator"
import { CartHydrator } from "@/components/shop/cart-hydrator"
import { ShopHeader } from "@/components/shop/shop-header"
import { getCurrentUser } from "@/lib/auth"

export default async function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()

  return (
    <div className="flex min-h-svh flex-col">
      <CartHydrator />
      <OrderHydrator />
      <ShopHeader userName={user?.name ?? ""} />
      <main className="flex-1">{children}</main>
    </div>
  )
}
