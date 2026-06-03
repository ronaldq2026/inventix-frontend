'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { useInventory } from '@/hooks/useInventory';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { LogOut, QrCode, Edit2, Search } from 'lucide-react';
import InventoryTable from '@/components/inventory-table';
import QRModal from '@/components/qr-modal';
import EditModal from '@/components/edit-modal';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { equipment, searchEquipment } = useInventory();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const filteredEquipment = searchEquipment(searchQuery);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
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
              <span className="text-sm text-blue-100">Hola, {user?.name}</span>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="bg-white/20 hover:bg-white/30 border-0 text-white"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-6 mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar por marca, serie, usuario, equipo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
          </div>
          <p className="text-sm text-gray-600">
            Mostrando {filteredEquipment.length} de {equipment.length} equipos
          </p>
        </Card>

        <InventoryTable
          equipment={filteredEquipment}
          onViewQR={(eq) => {
            setSelectedEquipment(eq);
            setShowQRModal(true);
          }}
          onEdit={(eq) => {
            setSelectedEquipment(eq);
            setShowEditModal(true);
          }}
        />
      </main>

      {showQRModal && selectedEquipment && (
        <QRModal equipment={selectedEquipment} onClose={() => setShowQRModal(false)} />
      )}

      {showEditModal && selectedEquipment && (
        <EditModal equipment={selectedEquipment} onClose={() => setShowEditModal(false)} />
      )}
    </div>
  );
}
