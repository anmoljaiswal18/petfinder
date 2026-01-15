import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './routes/Home';
import RegisterAnimal from './routes/RegisterAnimal';
import AnimalProfile from './routes/AnimalProfile';
import Dashboard from './routes/Dashboard';
import Login from './routes/Login';
import Header from './components/Header';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<RegisterAnimal />} />
          <Route path="/animals/:id" element={<AnimalProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}
