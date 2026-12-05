"use client"

import { useEffect } from "react"
import L from "leaflet"
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet"
import "leaflet/dist/leaflet.css"

import { STORE_LOCATION, type LatLng } from "@/lib/geo"

const icon = (url: string) =>
  L.icon({
    iconUrl: url,
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  })
const customerIcon = icon(
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png"
)
const storeIcon = icon(
  "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png"
)

function ClickToPlace({ onChange }: { onChange: (p: LatLng) => void }) {
  useMapEvents({ click: (e) => onChange([e.latlng.lat, e.latlng.lng]) })
  return null
}

function FlyTo({ position }: { position: LatLng | null }) {
  const map = useMap()
  useEffect(() => {
    if (position) map.flyTo(position, 15)
  }, [position, map])
  return null
}

export default function DeliveryMap({
  value,
  onChange,
}: {
  value: LatLng | null
  onChange: (p: LatLng) => void
}) {
  return (
    <MapContainer
      center={STORE_LOCATION}
      zoom={13}
      className="z-0 h-80 w-full rounded-lg"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Marker position={STORE_LOCATION} icon={storeIcon} />
      {value && (
        <Marker
          position={value}
          icon={customerIcon}
          draggable
          eventHandlers={{
            dragend: (e) => {
              const { lat, lng } = e.target.getLatLng()
              onChange([lat, lng])
            },
          }}
        />
      )}
      <ClickToPlace onChange={onChange} />
      <FlyTo position={value} />
    </MapContainer>
  )
}
