import React, { useEffect } from 'react';
import './socialmedia.css';

const SocialMedia = ({ title, subtitle, widgetId }) => {
  // Este efecto carga el script de Elfsight una sola vez
  useEffect(() => {
    // Verificamos si el script ya existe para no duplicarlo
    if (!document.querySelector('script[src="https://elfsightcdn.com/platform.js"]')) {
      const script = document.createElement('script');
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);

      return () => {
        // Opcional: remover script al desmontar
      }
    }
  }, []);
  
  // Si no se pasa un widgetId, no mostramos nada (o un mensaje de error)
  if (!widgetId) return null;

  return (
    <div className="social-media-container">
      {title && <h2 className="social-title">{title}</h2>}
      {subtitle && <p className="social-subtitle">{subtitle}</p>}
      
      {/* Widget de Elfsight dinámico */}
      <div 
        className={`elfsight-app-${widgetId}`} 
        data-elfsight-app-lazy
      ></div>
      
    </div>
  );
};

export default SocialMedia;
