import React from 'react';
import './catalogo.css';

const Catalogo = () => {
    return (
        <div className="catalogo-container">
            <h1>Catálogo de Vehículos</h1>
            <p>Explora nuestra amplia gama de camionetas, camiones y cabezales.</p>
            <div className="catalogo-grid">
                {/* Search and filters will go here */}
                <p>Cargando productos...</p>
            </div>
        </div>
    );
};

export default Catalogo;
