import { z } from "zod"

export const loginSchema = z.object({
  email: z.email("أدخل بريداً إلكترونياً صحيحاً"),
  password: z.string().min(6, "كلمة المرور 6 أحرف على الأقل"),
})

export type LoginSchemaType = z.infer<typeof loginSchema>