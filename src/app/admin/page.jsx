'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Admin() {
  const [nuevoUser, setNuevoUser] = useState('');
  const [nuevaPass, setNuevaPass] = useState('');
  const [mensaje, setMensaje] = useState('');
  const router = useRouter();

  const guardarUsuario = async (e) => {
    e.preventDefault(); 
    // Aquí mi diseño llama a TU otra ruta de Back-End para insertar
    const respuesta = await fetch('/api/registro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: nuevoUser, password: nuevaPass }),
    });

    const datos = await respuesta.json();
    setMensaje(datos.mensaje);
    if(datos.exito) { setNuevoUser(''); setNuevaPass(''); }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>👑 Panel Secreto de Admin</h1>
      <button onClick={() => router.push('/')} style={{ marginBottom: '20px', cursor: 'pointer' }}>Cerrar Sesión</button>

      <form onSubmit={guardarUsuario} style={{ display: 'inline-flex', flexDirection: 'column', gap: '15px', width: '300px', padding: '20px', background: '#f0f8ff', borderRadius: '8px' }}>
        <h3>Registrar Empleado</h3>
        <input type="text" placeholder="Nuevo usuario" value={nuevoUser} onChange={(e) => setNuevoUser(e.target.value)} style={{ padding: '10px' }} required />
        <input type="password" placeholder="Nueva contraseña" value={nuevaPass} onChange={(e) => setNuevaPass(e.target.value)} style={{ padding: '10px' }} required />
        <button type="submit" style={{ padding: '10px', background: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>Guardar en BD</button>
        {mensaje && <p style={{ color: 'green', fontWeight: 'bold' }}>{mensaje}</p>}
      </form>
    </div>
  );
}