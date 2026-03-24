import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  try {
    const { usuario, password } = await request.json();

    // LÓGICA: Insertar en la BD
    const [resultado] = await pool.query(
      'INSERT INTO usuarios (usuario, password) VALUES (?, ?)',
      [usuario, password]
    );

    return NextResponse.json({ exito: true, mensaje: '✅ ¡Usuario guardado en la nube exitosamente!' });
  } catch (error) {
    return NextResponse.json({ exito: false, mensaje: '❌ Falló la conexión' }, { status: 500 });
  }
}