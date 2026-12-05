"use client"

import { useState } from "react"
import { CheckoutForm } from "@/components/checkout/checkout-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { STORE_LOCATION, deliveryFee, distanceKm, type LatLng } from "@/lib/geo"

type CheckoutClientProps = {
  customerId: number
  defaultName: string
  defaultPhone: string
}

export function CheckoutClient({
  customerId,
  defaultName,
  defaultPhone,
}: CheckoutClientProps) {
  const [location, setLocation] = useState<LatLng | null>(null)

  const km = location ? distanceKm(STORE_LOCATION, location) : 0
  const fee = location ? deliveryFee(km) : 0

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <CheckoutForm
        customerId={customerId}
        defaultName={defaultName}
        defaultPhone={defaultPhone}
        location={location}
        onLocationChange={setLocation}
        km={km}
        fee={fee}
      />
      <OrderSummary deliveryFee={fee} />
    </div>
  )
}
