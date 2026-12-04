"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { checkoutSchema, type CheckoutSchemaType } from "@/lib/schemas"
import { useCartStore } from "@/stores/cart-store"

type CheckoutFormProps = {
  defaultName: string
  defaultPhone: string
}

export function CheckoutForm({ defaultName, defaultPhone }: CheckoutFormProps) {
  const router = useRouter()
  const clear = useCartStore((state) => state.clear)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutSchemaType>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: defaultName,
      phone: defaultPhone,
      address: "",
      notes: "",
    },
  })

  function onSubmit() {
    if (useCartStore.getState().items.length === 0) {
      toast.error("السلة فارغة")
      return
    }

    toast.success("تم استلام طلبك بنجاح")
    clear()
    router.replace("/")
    router.refresh()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>بيانات التوصيل</CardTitle>
        <CardDescription>أدخل معلوماتك لإتمام الطلب</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.name}>
              <FieldLabel htmlFor="name">الاسم</FieldLabel>
              <Input
                id="name"
                placeholder="اسمك الكامل"
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </Field>
            <Field data-invalid={!!errors.phone}>
              <FieldLabel htmlFor="phone">رقم الجوال</FieldLabel>
              <Input
                id="phone"
                type="tel"
                dir="ltr"
                placeholder="09xxxxxxxx"
                aria-invalid={!!errors.phone}
                {...register("phone")}
              />
              <FieldError errors={[errors.phone]} />
            </Field>
            <Field data-invalid={!!errors.address}>
              <FieldLabel htmlFor="address">العنوان</FieldLabel>
              <Input
                id="address"
                placeholder="المدينة، الشارع، رقم المبنى"
                aria-invalid={!!errors.address}
                {...register("address")}
              />
              <FieldError errors={[errors.address]} />
            </Field>
            <Field data-invalid={!!errors.notes}>
              <FieldLabel htmlFor="notes">ملاحظات (اختياري)</FieldLabel>
              <Input
                id="notes"
                placeholder="أي تفاصيل إضافية"
                aria-invalid={!!errors.notes}
                {...register("notes")}
              />
              <FieldError errors={[errors.notes]} />
            </Field>
            <Field>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "جارٍ الإرسال..." : "تأكيد الطلب"}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
