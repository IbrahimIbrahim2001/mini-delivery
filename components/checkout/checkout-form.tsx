"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { DeliveryMap } from "@/components/map/delivery-map-loader"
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
import { type LatLng } from "@/lib/geo"
import { checkoutSchema, type CheckoutSchemaType } from "@/lib/schemas"
import { useCartStore } from "@/stores/cart-store"
import { useOrderStore } from "@/stores/order-store"

type CheckoutFormProps = {
  customerId: number
  defaultName: string
  defaultPhone: string
  location: LatLng | null
  onLocationChange: (location: LatLng) => void
  km: number
  fee: number
}

export function CheckoutForm({
  customerId,
  defaultName,
  defaultPhone,
  location,
  onLocationChange,
  km,
  fee,
}: CheckoutFormProps) {
  const router = useRouter()
  const clear = useCartStore((state) => state.clear)

  function locateMe() {
    if (!navigator.geolocation) {
      toast.error("المتصفح لا يدعم تحديد الموقع")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => onLocationChange([pos.coords.latitude, pos.coords.longitude]),
      () => toast.error("تعذر تحديد موقعك، حرّك الدبوس يدوياً"),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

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

  function onSubmit(data: CheckoutSchemaType) {
    const items = useCartStore.getState().items

    if (items.length === 0) {
      toast.error("السلة فارغة")
      return
    }

    if (!location) {
      toast.error("حدد موقع التوصيل على الخريطة أولاً")
      return
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )

    useOrderStore.getState().createOrder({
      customerId,
      customer: {
        name: data.name,
        phone: data.phone,
        address: data.address,
        notes: data.notes || undefined,
      },
      items: items.map((item) => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        qty: item.quantity,
      })),
      subtotal,
      deliveryFee: fee,
      total: Math.round((subtotal + fee) * 100) / 100,
      location,
    })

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
            <Field>
              <FieldLabel>موقع التوصيل</FieldLabel>
              <div className="flex">
                <Button type="button" variant="outline" onClick={locateMe}>
                  تحديد موقعي تلقائياً
                </Button>
              </div>
              <DeliveryMap value={location} onChange={onLocationChange} />
              <p className="text-sm text-muted-foreground">
                المسافة: {km.toFixed(1)} كم — رسوم التوصيل: {fee}
              </p>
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
              <Button type="submit" disabled={isSubmitting || !location}>
                {isSubmitting ? "جارٍ الإرسال..." : "تأكيد الطلب"}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
