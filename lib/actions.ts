"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import users from "@/data/users.json"
import { loginSchema, type LoginSchemaType } from "./schemas"

export async function login(payload: LoginSchemaType) {
  const parsed = loginSchema.safeParse(payload)
  if (!parsed.success) {
    return { status: false as const, message: "بيانات غير صالحة" }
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

  ;(await cookies()).set("session", String(user.id), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return {
    status: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  }
}

export async function logout() {
  (await cookies()).delete("session")
  redirect("/login")
}
