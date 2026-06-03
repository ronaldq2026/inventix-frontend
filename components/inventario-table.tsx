'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Search, QrCode, Eye } from 'lucide-react';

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

interface InventarioTableProps {
  onQRClick: (equipment: Equipment) => void;
  onViewClick: (equipment: Equipment) => void;
}

export function InventarioTable({
  onQRClick,
  onViewClick,
}: InventarioTableProps) {
  const [equipos, setEquipos] = useState<Equipment[]>([]);
  const [filteredEquipos, setFilteredEquipos] = useState<Equipment[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEquipos();
  }, []);

  const fetchEquipos = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/inventario');
      const data = await response.json();
      setEquipos(data.data);
      setFilteredEquipos(data.data);
    } catch (error) {
      console.error('Error al obtener inventario:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (value: string) => {
    setSearch(value);
    if (value) {
      try {
        const response = await fetch(`/api/inventario?search=${value}`);
        const data = await response.json();
        setFilteredEquipos(data.data);
      } catch (error) {
        console.error('Error al buscar:', error);
      }
    } else {
      setFilteredEquipos(equipos);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Buscar por serie, usuario, marca o modelo..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={fetchEquipos} variant="outline">
          Actualizar
        </Button>
      </div>

      <Card>
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Cargando equipos...</div>
        ) : filteredEquipos.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No se encontraron equipos
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="font-semibold">Marca</TableHead>
                  <TableHead className="font-semibold">Modelo</TableHead>
                  <TableHead className="font-semibold">Serie</TableHead>
                  <TableHead className="font-semibold">Estado</TableHead>
                  <TableHead className="font-semibold">Usuario</TableHead>
                  <TableHead className="font-semibold">Equipo</TableHead>
                  <TableHead className="font-semibold">Localidad</TableHead>
                  <TableHead className="font-semibold text-right">
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipos.map((equipo) => (
                  <TableRow key={equipo.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{equipo.marca}</TableCell>
                    <TableCell>{equipo.modelo}</TableCell>
                    <TableCell className="font-mono text-sm">
                      {equipo.serie}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          equipo.estado === 'Nuevo'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {equipo.estado}
                      </span>
                    </TableCell>
                    <TableCell>{equipo.usuario}</TableCell>
                    <TableCell className="text-sm">{equipo.nombreEquipo}</TableCell>
                    <TableCell>{equipo.localidad}</TableCell>
                    <TableCell className="text-right space-x-2 flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onViewClick(equipo)}
                        title="Ver detalles"
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => onQRClick(equipo)}
                        className="bg-blue-600 hover:bg-blue-700"
                        title="Generar QR"
                      >
                        <QrCode className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>

      <div className="text-sm text-gray-600">
        Total: {filteredEquipos.length} equipos
      </div>
    </div>
  );
}
