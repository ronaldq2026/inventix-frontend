'use client';

import { Equipment } from '@/hooks/useInventory';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QrCode, Edit2 } from 'lucide-react';

interface Props {
  equipment: Equipment[];
  onViewQR: (eq: Equipment) => void;
  onEdit: (eq: Equipment) => void;
}

export default function InventoryTable({ equipment, onViewQR, onEdit }: Props) {
  if (equipment.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-500">No se encontraron equipos</p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Marca</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Modelo</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Serie</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Usuario</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Estado</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Ubicación</th>
              <th className="px-4 py-3 text-center font-semibold text-gray-700">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {equipment.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-900 font-medium">{item.marca}</td>
                <td className="px-4 py-3 text-gray-600">{item.modelo}</td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{item.serie}</td>
                <td className="px-4 py-3 text-gray-600">{item.usuario}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                    item.estado === 'Nuevo' ? 'bg-green-100 text-green-800' :
                    item.estado === 'Usado' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {item.estado}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600 text-xs">{item.localizacion}</td>
                <td className="px-4 py-3 text-center space-x-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onViewQR(item)}
                    className="inline-flex items-center"
                  >
                    <QrCode className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(item)}
                    className="inline-flex items-center"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
