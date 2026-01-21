import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';
import logo from '../../assets/medusaware.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-header">
        <div className="navbar-logo">
          <Link to="/">
            <img
              src={logo}
              alt="MedusaWare Logo"
              className="logo-img"
              onError={(e) => {
                e.target.style.display = 'none';
                if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
              }}
            />
            <span style={{ display: 'none' }} className="logo-fallback">@MedusaWare</span>
          </Link>
        </div>
        <div className="navbar-row">

          <div className="hamburger" onClick={toggleMenu}>
            <span className={isOpen ? "bar active" : "bar"}></span>
            <span className={isOpen ? "bar active" : "bar"}></span>
            <span className={isOpen ? "bar active" : "bar"}></span>
          </div>
        </div>
        <div className="brand-tagline">
          <span className="brand-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24">
              <defs>
                <linearGradient id="igGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#405de6" />
                  <stop offset="25%" stop-color="#5851db" />
                  <stop offset="50%" stop-color="#4d1da5ff" />
                  <stop offset="75%" stop-color="#4b0ef5ff" />
                  <stop offset="100%" stop-color="#a41ec5ff" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="10" fill="url(#igGradient)" />
              <path d="M10.2 14.6l-2.1-2.1-1.4 1.4 3.5 3.5 6.1-6.1-1.4-1.4z" fill="#ffffffff" />
            </svg>
          </span>
          <span className="brand-text">@MedusaWare</span>
        </div>

        <div className="navbar-address">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="20" height="20" fill="currentColor" className="address-icon">
            <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 0 1 0-128z" />
          </svg>
          <span className="address-text">@MedusaWare,  (Santo Domingo - Ecuador)</span>
        </div>
      </div>
      <ul className={`navbar-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/" onClick={toggleMenu}>Inicio</Link></li>
        <li><Link to="/nosotros" onClick={toggleMenu}>Nosotros</Link></li>
        <li><Link to="/ubicacion" onClick={toggleMenu}>Ubicación</Link></li>
        <li><Link to="/catalogo" onClick={toggleMenu}>Catálogo</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
