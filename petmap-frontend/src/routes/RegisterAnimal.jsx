import React, { useState } from 'react';
import MapPicker from '../components/MapPicker';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function RegisterAnimal() {
  const [form, setForm] = useState({
    name: '',
    species: 'dog',
    status: 'street',
    approx_age: ''
  });
  const [photo, setPhoto] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async () => {
    setLoading(true);
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('species', form.species);
    fd.append('status', form.status);
    fd.append('approx_age', form.approx_age);
    if (photo) fd.append('photo', photo);
    if (location) fd.append('location', JSON.stringify(location));

    try {
      const res = await api.post('/animals', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      const created = res.data.data || res.data;
      alert('Registered!');
      if (created && created.id) navigate(`/animals/${created.id}`);
    } catch (err) {
      console.error(err);
      alert('Failed to register. Check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-lg font-semibold">Register Animal</h2>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="Name" className="p-2 border rounded" />
          <select value={form.species} onChange={e=>setForm({...form, species: e.target.value})} className="p-2 border rounded">
            <option value="dog">Dog</option><option value="cat">Cat</option><option value="cow">Cow</option>
          </select>

          <select value={form.status} onChange={e=>setForm({...form, status: e.target.value})} className="p-2 border rounded">
            <option value="street">Street</option><option value="adopted">Adopted</option><option value="foster">Foster</option>
          </select>

          <input value={form.approx_age} onChange={e=>setForm({...form, approx_age: e.target.value})} placeholder="Approx age" className="p-2 border rounded" />
        </div>

        <div className="mt-3">
          <label className="block mb-1">Photo</label>
          <input type="file" accept="image/*" onChange={(e)=>setPhoto(e.target.files[0])} />
        </div>

        <div className="mt-3">
          <label className="block mb-1">Pick location</label>
          <MapPicker value={location} onChange={setLocation} />
        </div>

        <div className="mt-4">
          <button onClick={submit} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
            {loading ? 'Saving...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
}
