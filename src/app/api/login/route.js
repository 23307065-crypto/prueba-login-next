import { NextResponse } from 'next/server';
import pool from '@/lib/db'; // Tu conexión a Alwaysdata

export async function POST(request) {
  try {
    const { usuario, password } = await request.json();

    // LÓGICA: Buscar en la BD si existe
    const [filas] = await pool.query(
      'SELECT * FROM usuarios WHERE usuario = ? AND password = ?',
      [usuario, password]
    );

    if (filas.length > 0) {
      return NextResponse.json({ exito: true }); // Le dices a mi diseño que SÍ pase
    } else {
      return NextResponse.json({ exito: false }); // Le dices a mi diseño que NO pase
    }
  } catch (error) {
    return NextResponse.json({ exito: false, mensaje: 'Error interno' }, { status: 500 });
  }
}