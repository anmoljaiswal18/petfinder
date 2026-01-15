import React from 'react';

export default function VaccinationList({ data = [] }) {
  if (!data.length) return <div className="text-sm text-slate-500">No vaccination records</div>;
  return (
    <ul className="space-y-2">
      {data.map((v) => (
        <li key={v.id} className="bg-white p-3 rounded shadow">
          <div className="font-medium">{v.vaccine_name}</div>
          <div className="text-sm text-slate-600">Given: {v.date_given}</div>
          {v.next_due && <div className="text-sm text-rose-600">Next due: {v.next_due}</div>}
        </li>
      ))}
    </ul>
  );
}
