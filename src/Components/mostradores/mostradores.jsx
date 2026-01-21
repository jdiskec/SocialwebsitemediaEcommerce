import React from 'react';
import './mostradores.css';
import portadaImg from '../../assets/medusaware.png';

const Mostradores = () => {
  return (
    <div className="mostradores-container">
      <div className="portada-wrapper">
        <img 
          src={portadaImg} 
          alt="MedusaWare Portada" 
          className="portada-img"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'block';
          }} 
        />
        <div className="portada-placeholder" style={{display: 'none'}}>
          <h2>Bienvenido a MedusaWare</h2>    
          <p></p>
        </div>
      </div>
    </div>
  );
};

export default Mostradores;
