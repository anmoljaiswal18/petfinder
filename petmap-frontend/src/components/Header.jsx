import React from 'react';
import { Link } from 'react-router-dom';
import { getToken, logout } from '../utils/auth';

export default function Header() {
  const isAuth = !!getToken();

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-slate-800">PetMap</Link>
        <nav className="flex gap-4 items-center">
          <Link to="/" className="text-slate-600 hover:text-slate-900">Home</Link>
          <Link to="/register" className="text-slate-600 hover:text-slate-900">Register Animal</Link>
          <Link to="/dashboard" className="text-slate-600 hover:text-slate-900">My Animals</Link>
          {isAuth ? (
            <button
              onClick={() => { logout(); window.location.href = '/'; }}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
