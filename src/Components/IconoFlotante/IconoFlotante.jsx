import React from 'react';
import './IconoFlotante.css';
import medusaWare from '../../assets/medusaware.png';

const IconoFlotante = () => {
  return (
    <div className="icono-flotante-container">
      <div className="icono-flotante-letrero">
        <span className="letrero-texto">Adquiere ya tu auto con MEDUSAWARE!</span>
      </div>
      <a href="https://wa.me/593984549889" target="_blank" rel="noopener noreferrer">
        <img src={medusaWare} alt="Adquiere tu auto" className="icono-flotante-imagen" />
      </a>
    </div>
  );
};

export default IconoFlotante;
