"use client"

import dynamic from "next/dynamic"
import { Skeleton } from "@/components/ui/skeleton"

export const DeliveryMap = dynamic(() => import("./delivery-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-80 w-full" />,
})
