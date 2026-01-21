import React from 'react';
import './ubicacion.css';

const Ubicacion = () => {
  return (
    <div className="ubicacion-container">
      <h1>Ubicación</h1>
      <p>Encuéntranos en nuestras oficinas principales.</p>
      <div className="map-container">
        <iframe
          title="Ubicación MedusaWare"
           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29667.79690781459!2d-79.17820196153657!3d-0.25548916878163946!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d546535730a17d%3A0xcef17541041b9f63!2sSanto%20Domingo!5e1!3m2!1ses-419!2sec!4v1768501983541!5m2!1ses-419!2sec" 
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Ubicacion;
