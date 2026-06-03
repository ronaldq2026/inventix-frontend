import { promises as fs } from 'fs';
import { join } from 'path';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

interface Equipment {
  id: string;
  marca: string;
  modelo: string;
  serie: string;
  estado: string;
  articulosExtras: string;
  uso: string;
  columna1: string;
  usuario: string;
  nombreEquipo: string;
  trabajando: string;
  localidad: string;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search')?.toLowerCase() || '';

    // Leer el archivo de inventario
    const inventarioPath = join(process.cwd(), 'data', 'inventario.json');
    const inventarioData = await fs.readFile(inventarioPath, 'utf-8');
    const { inventario }: { inventario: Equipment[] } = JSON.parse(inventarioData);

    // Filtrar si hay búsqueda
    let resultado = inventario;
    if (search) {
      resultado = inventario.filter(
        (item) =>
          item.serie.toLowerCase().includes(search) ||
          item.usuario.toLowerCase().includes(search) ||
          item.marca.toLowerCase().includes(search) ||
          item.modelo.toLowerCase().includes(search) ||
          item.nombreEquipo.toLowerCase().includes(search)
      );
    }

    return NextResponse.json({
      success: true,
      data: resultado,
      total: resultado.length,
    });
  } catch (error) {
    console.error('Error al obtener inventario:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
