import { redirect } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AddToCartButton } from "@/components/shop/add-to-cart-button"
import { getCurrentUser } from "@/lib/auth"
import { getMeals } from "@/lib/data"

export const instant = false

export default async function ShopPage() {
  const user = await getCurrentUser()

  if (!user || user.role === "admin") redirect("/login")

  const meals = getMeals()

  return (
    <div className="mx-auto w-full max-w-4xl p-4 md:p-6">
      <h1 className="mb-4 text-xl font-semibold">الوجبات</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {meals.map((meal) => (
          <div key={meal.id}>
            <Card>
              <CardHeader>
                <CardTitle>{meal.name}</CardTitle>
                <CardDescription>{meal.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-3 text-sm">
                <div className="flex flex-col">
                  <span className="text-muted-foreground">{meal.category}</span>
                  <span className="font-medium">{meal.price}</span>
                </div>
                <AddToCartButton meal={meal} />
              </CardContent>
            </Card>
          </div>
        ))}
      </ul>
    </div>
  )
}
