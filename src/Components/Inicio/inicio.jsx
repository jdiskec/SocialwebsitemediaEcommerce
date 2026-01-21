import React from 'react';
import Navbar from '../Navbar/navbar';
import Mostradores from '../mostradores/mostradores';
import Watch from '../watch/watch';
import SocialMedia from '../SocialMedia/socialmedia';
import IconoFlotante from '../IconoFlotante/IconoFlotante';
import './inicio.css';

const Inicio = () => {
  return (
    <div className="inicio-container">
      <Navbar />
      <div className="hero-section">
        <h1>Bienvenido a tu website por MedusaWare</h1>
        <p>Tu destino confiable para tu empresa online!</p>
      </div>

      {/* Sección de TikTok */}
      <SocialMedia
        title="Síguenos en TikTok"
        subtitle="Mantente al día con nuestras últimas novedades"
        widgetId="d2829e15-c8b6-467e-8857-c90cea75121c"
      />
      {/* Nueva sección de Instagram (Ejemplo: colócala donde prefieras, aquí la pongo antes de los mostradores) */}
      <div className="instagram-section">
        <SocialMedia
          title="Nuestro Instagram"
          subtitle="Fotos exclusivas y entregas"
          widgetId="bfcf55f9-feae-4cf0-8be5-f7185aca472b"
        />
      </div>

      <Watch />
      <div className="main-content">
        {/* Sección de Google Reviews */}

      </div>
      {/* Icono flotante con imagen */}
    </div>
  );
};

export default Inicio;
