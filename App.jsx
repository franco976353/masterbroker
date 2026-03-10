import React from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QueHacemos from './components/QueHacemos';
import QueOfrecemos from './components/QueOfrecemos';
import Seguros from './components/Seguros';
import Dashboard from './components/Dashboard';
import Ubicacion from './components/Ubicacion';
import DescargaApp from './components/DescargaApp';
import Contacto from './components/Contacto';
import Footer from './components/Footer';
import AbsanetFloatingButton from './components/AbsanetFloatingButton';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <ParticleBackground />
      <Navbar />
      <main className="main-content">
        <Hero />
        <QueHacemos />
        <QueOfrecemos />
        <Seguros />
        <Dashboard />
        <Ubicacion />
        <DescargaApp />
        <Contacto />
      </main>
      <Footer />
      <AbsanetFloatingButton />
    </div>
  );
}

export default App;
