"use server"

import { cookies } from "next/headers"
import { SESSION_COOKIE } from "@/lib/auth"
import users from "@/data/users.json"
import { loginSchema, type LoginSchemaType } from "./schemas"

export async function login(payload: LoginSchemaType) {
  const parsed = loginSchema.safeParse(payload)
  if (!parsed.success) {
    return { status: false, message: "بيانات غير صالحة" }
  }

  const { email, password } = parsed.data
  const user = users.find(
    (u) => u.email === email.trim().toLowerCase() && u.password === password
  )

  if (!user) {
    return {
      status: false,
      message: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    }
  }

  const isAdmin = user.role === "admin";

  (await cookies()).set(SESSION_COOKIE, String(user.id), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    ...(isAdmin ? {} : { maxAge: 60 * 60 * 24 * 30 }),
  })

  return {
    status: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  }
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE)
}
