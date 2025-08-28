import React from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'

function MapSection() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10">
      <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={false} style={{ height: 360 }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </MapContainer>
    </div>
  )
}

export default MapSection

