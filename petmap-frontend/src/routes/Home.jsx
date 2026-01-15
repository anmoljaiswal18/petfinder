import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Link } from 'react-router-dom';

const markerIcon = new L.Icon({
  iconUrl:
    'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="22" height="28"><path fill="%23006b5e" d="M11 0C6.1 0 2 4.1 2 9c0 5.9 9 19 9 19s9-13.1 9-19C29 4.1 24.9 0 20 0H11z"/></svg>',
  iconSize: [22, 28],
  iconAnchor: [11, 28]
});

export default function Home() {
  const [animals, setAnimals] = useState([]);
  const [center, setCenter] = useState({ lat: 25.4358, lng: 81.8463 });
  const [q, setQ] = useState('');

  useEffect(() => {
    fetchAnimals();
  }, []);

  async function fetchAnimals() {
    try {
      const res = await api.get('/animals');
      setAnimals(res.data.data || res.data || []);
    } catch (err) {
      console.error(err);
      // fallback to empty
    }
  }

  const filtered = animals.filter(a => !q || (a.name && a.name.toLowerCase().includes(q.toLowerCase())));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="col-span-2">
        <div className="h-[70vh] rounded overflow-hidden border">
          <MapContainer center={[center.lat, center.lng]} zoom={12} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors' />
            {filtered.map((a) => a.location && a.location.lat && (
              <Marker key={a.id} position={[a.location.lat, a.location.lng]} icon={markerIcon}>
                <Popup>
                  <div className="min-w-[200px]">
                    <div className="font-bold">{a.name || 'Unnamed'}</div>
                    <div className="text-sm">{a.species} • {a.status}</div>
                    <div className="mt-2">
                      <Link to={`/animals/${a.id}`} className="text-blue-600 text-sm">View profile</Link>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      <aside>
        <div className="bg-white p-4 rounded shadow space-y-3">
          <div>
            <input placeholder="Search by name" value={q} onChange={(e)=>setQ(e.target.value)}
              className="w-full border p-2 rounded" />
          </div>
          <div>
            <h3 className="font-semibold">Nearby animals</h3>
            <ul className="space-y-2 max-h-[50vh] overflow-auto mt-2">
              {filtered.map(a => (
                <li key={a.id} className="p-2 border rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{a.name || 'Unnamed'}</div>
                      <div className="text-sm text-slate-600">{a.species} • {a.status}</div>
                    </div>
                    <Link className="text-blue-600 text-sm" to={`/animals/${a.id}`}>Open</Link>
                  </div>
                </li>
              ))}
              {!filtered.length && <div className="text-sm text-slate-500">No animals found</div>}
            </ul>
          </div>
        </div>

        <div className="mt-4">
          <Link to="/register" className="block bg-green-600 text-white p-3 text-center rounded">Register an animal</Link>
        </div>
      </aside>
    </div>
  );
}
