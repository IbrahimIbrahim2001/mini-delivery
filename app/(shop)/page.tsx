import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"

export const instant = false

export default async function ShopPage() {
  const user = await getCurrentUser()

  if (!user || user.role === "admin") redirect("/login")

  return <div>ShopPage</div>
}
