"use client"

import L from "leaflet"
import { MapContainer, Marker, Polyline, TileLayer } from "react-leaflet"
import "leaflet/dist/leaflet.css"

import { STORE_LOCATION, type LatLng } from "@/lib/geo"

const pin = (url: string) =>
  L.icon({
    iconUrl: url,
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  })

const storeIcon = pin(
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
)
const customerIcon = pin(
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png"
)

const driverIcon = L.divIcon({
  className: "",
  html: '<div style="width:18px;height:18px;border-radius:9999px;background:#ea580c;border:3px solid #fff;box-shadow:0 0 0 2px #ea580c"></div>',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
})

export default function TrackingMap({
  customer,
  driver,
}: {
  customer: LatLng
  driver: LatLng
}) {
  return (
    <MapContainer
      bounds={[STORE_LOCATION, customer]}
      boundsOptions={{ padding: [40, 40] }}
      className="z-0 h-80 w-full rounded-lg"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Polyline positions={[STORE_LOCATION, customer]} dashArray="6 8" />
      <Marker position={STORE_LOCATION} icon={storeIcon} />
      <Marker position={customer} icon={customerIcon} />
      <Marker position={driver} icon={driverIcon} />
    </MapContainer>
  )
}
