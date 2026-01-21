import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Inicio from './Components/Inicio/inicio';
import Nosotros from './Components/Nosotros/nosotros';
import Ubicacion from './Components/Ubicacion/ubicacion';
import AutosSemiNuevos from './Components/Autos-semi-nuevos/autos-semi-nuevos';
import Navbar from './Components/Navbar/navbar';
import Background from './Components/background/background';
import ButonWasap from './Components/butonwasap/butonwasap';
import './App.css';

import Catalogo from './Components/Catalogo/catalogo';

function App() {
  return (
    <div className="app-container">
      <Background />
      <ButonWasap />

      <Routes>
        {/* Inicio usually has its own layout or specific Navbar placement */}
        <Route path="/" element={<Inicio />} />

        {/* Common Page Layout structure */}
        <Route path="/nosotros" element={<Layout component={<Nosotros />} />} />
        <Route path="/ubicacion" element={<Layout component={<Ubicacion />} />} />
        <Route path="/catalogo" element={<Layout component={<Catalogo />} />} />
        <Route path="/autos-semi-nuevos" element={<Layout component={<AutosSemiNuevos />} />} />
      </Routes>
    </div>
  );
}

// Simple Layout wrapper for internal pages
const Layout = ({ component }) => (
  <>
    <Navbar />
    <div className="page-content">
      {component}
    </div>
  </>
);


export default App;
