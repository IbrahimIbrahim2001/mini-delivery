import { z } from "zod"
import isMobilePhone from "validator/lib/isMobilePhone"

export const loginSchema = z.object({
  email: z.email("أدخل بريداً إلكترونياً صحيحاً"),
  password: z.string().min(6, "كلمة المرور 6 أحرف على الأقل"),
})

export type LoginSchemaType = z.infer<typeof loginSchema>

export const checkoutSchema = z.object({
  name: z.string().min(3, "الاسم 3 أحرف على الأقل"),
  phone: z
    .string()
    .refine(
      (value) => /^09\d{8}$/.test(value) && isMobilePhone(value, "ar-SY"),
      "رقم الجوال يجب أن يكون 10 أرقام ويبدأ بـ 09"
    ),
  address: z.string().min(10, "العنوان 10 أحرف على الأقل"),
  notes: z.string().max(300, "الملاحظات 300 حرف كحد أقصى").optional(),
})

export type CheckoutSchemaType = z.infer<typeof checkoutSchema>