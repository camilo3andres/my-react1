'use client';
import { useState } from "react";

export default function Page() {
  // Estado inicial con 3 tareas
  const [tareas, setTareas] = useState([
    "Estudiar React",
    "Hacer ejercicio",
    "Leer un libro"
  ]);
  const [nuevaTarea, setNuevaTarea] = useState(""); // Para el input

  // Función para agregar tarea
  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return; // Evitar tareas vacías
    setTareas([...tareas, nuevaTarea]);
    setNuevaTarea(""); // Limpiar el input
  };

  // Función para eliminar tarea
  const eliminarTarea = (index) => {
    const nuevasTareas = tareas.filter((_, i) => i !== index);
    setTareas(nuevasTareas);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <h1>Lista de Tareas</h1>

      {/* Input y botón para agregar */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una nueva tarea"
          style={{ padding: '8px', borderRadius: '5px', marginRight: '10px' }}
        />
        <button
          onClick={agregarTarea}
          style={{ padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
        >
          Agregar
        </button>
      </div>

      {/* Render condicional: si no hay tareas */}
      {tareas.length === 0 ? (
        <p>No tiene tareas pendientes</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tareas.map((tarea, index) => (
            <li
              key={index}
              style={{
                margin: '10px',
                padding: '10px',
                border: '1px solid gray',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                maxWidth: '400px',
                marginInline: 'auto'
              }}
            >
              {tarea}
              <button
                onClick={() => eliminarTarea(index)}
                style={{
                  marginLeft: '15px',
                  backgroundColor: 'red',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '5px 10px',
                  cursor: 'pointer'
                }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
