import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const markerIcon = new L.Icon({
  iconUrl:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36"><path fill="%23ef4444" d="M14 0C8.5 0 4 4.5 4 10c0 6.6 10 26 10 26s10-19.4 10-26C34 4.5 29.5 0 24 0H14z"/><circle cx="14" cy="10" r="4" fill="white"/></svg>',
  iconSize: [28, 36],
  iconAnchor: [14, 36]
});

function LocationMarker({ position, onChange }) {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    }
  });

  return position ? <Marker position={[position.lat, position.lng]} icon={markerIcon} /> : null;
}

export default function MapPicker({ value, onChange, height = 350 }) {
  // default to a nearby location if none
  const defaultPos = value || { lat: 25.4358, lng: 81.8463 };

  return (
    <div style={{ height }} className="rounded overflow-hidden border">
      <MapContainer center={[defaultPos.lat, defaultPos.lng]} zoom={13} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker position={value} onChange={onChange} />
      </MapContainer>
      <div className="p-2 text-xs text-slate-600">Click on the map to pick a location.</div>
    </div>
  );
}
