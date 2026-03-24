'use client';
import { useRouter } from 'next/navigation';

export default function ErrorLogin() {
  const router = useRouter();

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: 'red', fontSize: '50px' }}>❌</h1>
      <h2>¡Acceso Denegado!</h2>
      <p>Tus credenciales no coinciden con la base de datos.</p>
      <button onClick={() => router.push('/')} style={{ padding: '10px 20px', background: '#333', color: 'white', border: 'none', cursor: 'pointer' }}>
        Volver al Login
      </button>
    </div>
  );
}