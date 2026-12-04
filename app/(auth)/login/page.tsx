import { LoginForm } from "@/components/auth/login-form"
import { getCurrentUser } from "@/lib/auth"
import { redirect } from "next/navigation"

export const instant = false

export default async function LoginPage() {
  const user = await getCurrentUser()

  if (user) redirect(user.role === "admin" ? "/admin/orders" : "/")

  return (
    <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </main>
  )
}
