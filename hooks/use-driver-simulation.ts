"use client"

import { useEffect, useState } from "react"

import { STORE_LOCATION, type LatLng } from "@/lib/geo"

const TICK_MS = 3000 // update every 3 seconds
const STEPS = 20 // the trip takes about 60 seconds

export function useDriverSimulation(destination: LatLng, active = true) {
  const [step, setStep] = useState(0)
  const [lat, lng] = destination

  useEffect(() => {
    if (!active) return
    const id = setInterval(() => {
      setStep((s) => Math.min(s + 1, STEPS))
    }, TICK_MS)
    return () => clearInterval(id)
  }, [active])

  const t = step / STEPS
  const position: LatLng = [
    STORE_LOCATION[0] + (lat - STORE_LOCATION[0]) * t,
    STORE_LOCATION[1] + (lng - STORE_LOCATION[1]) * t,
  ]

  return { position, arrived: step >= STEPS, progress: t }
}