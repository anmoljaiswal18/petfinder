import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetchMine();
  }, []);

  async function fetchMine() {
    try {
      const res = await api.get('/users/me');
      // depending on backend, fetch user's animals endpoint or use field
      // try /animals?created_by=me
      const animalsRes = await api.get('/animals?mine=true');
      setAnimals(animalsRes.data.data || animalsRes.data || []);
    } catch (err) {
      console.error(err);
    }
  }

  if (!animals) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">My Animals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {animals.map(a => (
          <div key={a.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-medium">{a.name || 'Unnamed'}</div>
              <div className="text-sm text-slate-600">{a.species} • {a.status}</div>
            </div>
            <Link to={`/animals/${a.id}`} className="text-blue-600">Open</Link>
          </div>
        ))}
        {!animals.length && <div className="text-slate-600">You haven't registered any animals yet.</div>}
      </div>
    </div>
  );
}
