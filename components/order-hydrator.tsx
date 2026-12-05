"use client"

import { useEffect } from "react"
import { useOrderStore } from "@/stores/order-store"

export function OrderHydrator() {
  useEffect(() => {
    useOrderStore.persist.rehydrate()
  }, [])

  return null
}
