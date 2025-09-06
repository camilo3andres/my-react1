

'use client';
import { useState, useEffect } from 'react';

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargado] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => {
        setProductos(data);
        setCargado(false);
      });
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h1>Listado de Productos</h1>

      {cargando ? (
        <p>Cargando productos...</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
            marginTop: '20px'
          }}
        >
          {productos.map(producto => (
            <div
              key={producto.id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '8px',
                padding: '10px',
                display: 'flex',             // Flexbox
                flexDirection: 'column',     // Vertical
                alignItems: 'center',        // Centrado horizontal
                justifyContent: 'center',    // Centrado vertical
                textAlign: 'center'          // Centra texto
              }}
            >
              <img
                src={producto.image}
                alt={producto.title}
                width="120"
                height="120"
                style={{ objectFit: 'contain', marginBottom: '10px' }}
              />
              <h3 style={{ fontSize: '14px', margin: '10px 0' }}>
                {producto.title}
              </h3>
              <p style={{ fontWeight: 'bold', color: '#333' }}>
                ${producto.price}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
