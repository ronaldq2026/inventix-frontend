'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { LogOut, QrCode, Scan } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const EQUIPMENT_DATA = [
  { id: 1, marca: 'MAC', modelo: 'Apple M2', serie: 'JCVP7N1', estado: 'Usado', usuario: 'Laura Guarino', nombreEquipo: 'lguarino-nb' },
  { id: 2, marca: 'MAC', modelo: 'Apple M2', serie: 'MM7213L2P', estado: 'Usado', usuario: 'Brenda Campusano', nombreEquipo: 'bcampusano-pc' },
  { id: 3, marca: 'MAC', modelo: 'Apple M4', serie: 'J49MTYF', estado: 'Nuevo', usuario: 'Patricio Urdanvia', nombreEquipo: 'patriciourdan-pc' },
  { id: 4, marca: 'LENOVO', modelo: 'L14', serie: 'PF33M48M', estado: 'Usado', usuario: 'Mariam Alarcón', nombreEquipo: 'malarcon-nb' },
  { id: 5, marca: 'LENOVO', modelo: 'L14', serie: 'PF33M43K', estado: 'Usado', usuario: 'Elizabeth Gutierrez', nombreEquipo: 'egutierrez-nb' },
  { id: 6, marca: 'LENOVO', modelo: 'L14', serie: 'PF33M496', estado: 'Usado', usuario: 'Carolina Iglesias', nombreEquipo: 'ciglesias-nb' },
  { id: 7, marca: 'HP', modelo: 'Pavilion', serie: 'SPF43NX07', estado: 'Usado', usuario: 'Yazmin Perez', nombreEquipo: 'yperez-nb' },
  { id: 8, marca: 'HP', modelo: 'ProBook', serie: 'SPF43QS3W', estado: 'Usado', usuario: 'Elizabeth Caceres', nombreEquipo: 'ecaceres-nb' },
  { id: 9, marca: 'LENOVO', modelo: 'L14', serie: 'PF43W5FT', estado: 'Usado', usuario: 'Francisco Cortes', nombreEquipo: 'fcortes-nb' },
  { id: 10, marca: 'LENOVO', modelo: 'L14', série: 'PF43XPV2', estado: 'Usado', usuario: 'Pedro Miranda', nombreEquipo: 'pmiranda-nb' },
];

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEquip, setSelectedEquip] = useState<any>(null);
  const [showQR, setShowQR] = useState(false);

  const filteredEquipment = EQUIPMENT_DATA.filter(
    (eq) =>
      eq.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.serie.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.nombreEquipo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const generateQRData = (equipment: any) => {
    return `Marca: ${equipment.marca}\nModelo: ${equipment.modelo}\nSerie: ${equipment.serie}\nUsuario: ${equipment.usuario}\nEstado: ${equipment.estado}`;
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Farmacias Ahumada</h1>
              <p className="text-blue-100 text-xs">Sistema de Inventario IT</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button
              onClick={() => setShowQR(true)}
              variant="secondary"
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <Scan className="w-4 h-4 mr-2" />
              Escanear QR
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                  Admin
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar Sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Búsqueda */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Buscar por marca, serie, usuario o equipo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Tabla */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Marca</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Modelo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Serie</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Equipo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredEquipment.map((equipment) => (
                <tr key={equipment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-900 font-medium">{equipment.marca}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{equipment.modelo}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{equipment.serie}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{equipment.usuario}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{equipment.nombreEquipo}</td>
                  <td className="px-6 py-3 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      equipment.estado === 'Nuevo' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {equipment.estado}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-sm space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedEquip(equipment);
                        setShowQR(true);
                      }}
                    >
                      QR
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedEquip(equipment)}
                    >
                      Ver
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* QR Modal */}
        {showQR && selectedEquip && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-xl font-bold mb-4">QR - {selectedEquip.marca} {selectedEquip.modelo}</h2>
              <div className="bg-gray-100 p-4 rounded-lg mb-4 text-sm text-gray-700 whitespace-pre-line">
                {generateQRData(selectedEquip)}
              </div>
              <Button onClick={() => setShowQR(false)} className="w-full">
                Cerrar
              </Button>
            </div>
          </div>
        )}

        {/* Detalles Modal */}
        {selectedEquip && !showQR && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
              <h2 className="text-xl font-bold mb-4">Detalles del Equipo</h2>
              <div className="space-y-3 text-sm mb-6">
                <p><span className="font-medium">Marca:</span> {selectedEquip.marca}</p>
                <p><span className="font-medium">Modelo:</span> {selectedEquip.modelo}</p>
                <p><span className="font-medium">Serie:</span> {selectedEquip.serie}</p>
                <p><span className="font-medium">Usuario:</span> {selectedEquip.usuario}</p>
                <p><span className="font-medium">Equipo:</span> {selectedEquip.nombreEquipo}</p>
                <p><span className="font-medium">Estado:</span> {selectedEquip.estado}</p>
              </div>
              <Button onClick={() => setSelectedEquip(null)} className="w-full">
                Cerrar
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
