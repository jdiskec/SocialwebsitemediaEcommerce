import React from 'react';
import { Link } from 'react-router-dom';
import './watch.css';

const Watch = () => {
  const camionetas = [
    {
      id: 1,
      nombre: "Camioneta Modelo 1",
      img: "src/assets/thmb_vigus-removebg-preview.png",
      link: "/catalogo"
    },
    {
      id: 2,
      nombre: "Camioneta Modelo 2",
      img: "src/assets/vigus4x2d-removebg-preview.png",
      link: "/catalogo"
    },
    {
      id: 3,
      nombre: "Camioneta Modelo 3",
      img: "src/assets/VIGUS-PLUS-4X4.png",
      link: "/catalogo"
    }
  ];

  const camiones = [
    {
      id: 1,
      nombre: "Camion JMC 2.8 Toneladas",
      img: "src/assets/2y8tone.png",
      link: "/catalogo"
    },
    {
      id: 2,
      nombre: "Camion JMC 3.4 Toneladas",
      img: "src/assets/3y4tone.png",
      link: "/catalogo"
    },
    {
      id: 3,
      nombre: "Camion JMC 5 Toneladas",
      img: "src/assets/5tone.png",
      link: "/catalogo"
    },
    {
      id: 4,
      nombre: "Camion JMC 6 Toneladas",
      img: "src/assets/6tone.png",
      link: "/catalogo"
    }
  ];

  const cabezales = [
    {
      id: 1,
      nombre: "Cabezal Faw JH 460 ",
      img: "src/assets/fawjh6.png",
      link: "/catalogo"
    }
  ];

  return (
    <div className="watch-container">
      <h1 className="watch-title">Nuestras Camionetas Destacadas</h1>
      <div className="watch-grid">
        {camionetas.map((camioneta) => (
          <Link to={camioneta.link} key={camioneta.id} className="watch-card">
            <div className="watch-img-wrapper">
              <img src={camioneta.img} alt={camioneta.nombre} className="watch-img" />
            </div>
            <div className="watch-info">
              <h3>{camioneta.nombre}</h3>
              <span className="ver-mas">Ver en Catálogo</span>
            </div>
          </Link>
        ))}
      </div>

      <h1 className="watch-title">Nuestros Camiones Destacados</h1>
      <div className="watch-grid">
        {camiones.map((camion) => (
          <Link to={camion.link} key={camion.id} className="watch-card">
            <div className="watch-img-wrapper">
              <img src={camion.img} alt={camion.nombre} className="watch-img" />
            </div>
            <div className="watch-info">
              <h3>{camion.nombre}</h3>
              <span className="ver-mas">Ver en Catálogo</span>
            </div>
          </Link>
        ))}
      </div>

      <h1 className="watch-title">Nuestros Cabezales Destacados</h1>
      <div className="watch-grid">
        {cabezales.map((cabezal) => (
          <Link to={cabezal.link} key={cabezal.id} className="watch-card">
            <div className="watch-img-wrapper">
              <img src={cabezal.img} alt={cabezal.nombre} className="watch-img" />
            </div>
            <div className="watch-info">
              <h3>{cabezal.nombre}</h3>
              <span className="ver-mas">Ver en Catálogo</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Watch;
