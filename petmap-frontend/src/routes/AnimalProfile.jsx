import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import QRViewer from '../components/QRViewer';
import VaccinationList from '../components/VaccinationList';

export default function AnimalProfile() {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);

  useEffect(() => {
    fetch();
  }, [id]);

  async function fetch() {
    try {
      const res = await api.get(`/animals/${id}`);
      setAnimal(res.data.data || res.data || res.data.animal);
    } catch (err) {
      console.error(err);
    }
  }

  if (!animal) return <div className="text-center text-slate-600">Loading...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="col-span-2 bg-white p-4 rounded shadow">
        <div className="flex gap-4">
          <img src={animal.photo_url || '/default-animal.jpg'} alt={animal.name} className="w-48 h-48 object-cover rounded" />
          <div>
            <h2 className="text-2xl font-bold">{animal.name || 'Unnamed'}</h2>
            <div className="text-sm text-slate-600">{animal.species} • {animal.status}</div>
            <div className="mt-2 text-sm">{animal.approx_age}</div>
            <div className="mt-3">
              <strong>Location:</strong> {animal.address || (animal.location && `${animal.location.lat}, ${animal.location.lng}`) || 'Hidden'}
            </div>
            <div className="mt-3">
              <strong>Notes:</strong>
              <p className="text-sm text-slate-700">{animal.notes || '—'}</p>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold">Vaccinations</h3>
          <div className="mt-2">
            <VaccinationList data={animal.vaccinations || []} />
          </div>
        </div>
      </div>

      <aside className="bg-white p-4 rounded shadow">
        <div className="mb-3">
          <strong>QR Tag</strong>
          <div className="mt-2"><QRViewer value={animal.qr_tag || animal.id} /></div>
        </div>

        {animal.feeder && (
          <div>
            <strong>Feeder</strong>
            <div className="mt-2 text-sm">
              {animal.feeder.feeder_name}<br />
              {animal.feeder.contact}
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
