import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import users from "@/data/users.json"

export const SESSION_COOKIE = "session"

export async function getCurrentUser() {
  const id = (await cookies()).get(SESSION_COOKIE)?.value
  if (!id) return null

  const user = users.find((u) => String(u.id) === id)
  if (!user) return null
  return {
    id: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
    phone: "phone" in user ? user.phone : undefined,
  }
}

export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  if (user.role !== "admin") redirect("/")
  return user
}