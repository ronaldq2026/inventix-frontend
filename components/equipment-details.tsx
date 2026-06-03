'use client';

import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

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

interface EquipmentDetailsProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EquipmentDetails({
  equipment,
  isOpen,
  onClose,
}: EquipmentDetailsProps) {
  if (!equipment) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Detalles del Equipo</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b">
            <div>
              <h3 className="text-2xl font-bold">
                {equipment.marca} {equipment.modelo}
              </h3>
              <p className="text-gray-600">Serie: {equipment.serie}</p>
            </div>
            <Badge
              variant={equipment.estado === 'Nuevo' ? 'default' : 'secondary'}
              className="text-base px-4 py-2"
            >
              {equipment.estado}
            </Badge>
          </div>

          {/* Grid de información */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="p-4 bg-blue-50">
              <h4 className="font-semibold text-gray-700 mb-3">
                Información del Equipo
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 font-medium">MARCA</p>
                  <p className="text-lg font-semibold">{equipment.marca}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">MODELO</p>
                  <p className="text-lg font-semibold">{equipment.modelo}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">SERIE</p>
                  <p className="font-mono text-sm">{equipment.serie}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-green-50">
              <h4 className="font-semibold text-gray-700 mb-3">Usuario</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 font-medium">NOMBRE</p>
                  <p className="text-lg font-semibold">{equipment.usuario}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">
                    NOMBRE DE EQUIPO
                  </p>
                  <p className="font-mono text-sm">{equipment.nombreEquipo}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-purple-50">
              <h4 className="font-semibold text-gray-700 mb-3">Estado</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 font-medium">ESTADO</p>
                  <p className="text-lg font-semibold">{equipment.estado}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">TRABAJANDO</p>
                  <p className="text-lg font-semibold">{equipment.trabajando}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-orange-50">
              <h4 className="font-semibold text-gray-700 mb-3">Ubicación</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600 font-medium">LOCALIDAD</p>
                  <p className="text-lg font-semibold">{equipment.localidad}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 font-medium">USO</p>
                  <p className="text-lg font-semibold">{equipment.uso}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Additional Info */}
          <Card className="p-4 bg-gray-50">
            <h4 className="font-semibold text-gray-700 mb-3">
              Información Adicional
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 font-medium">
                  ARTÍCULOS EXTRAS
                </p>
                <p className="text-sm">{equipment.articulosExtras}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 font-medium">CÓDIGO</p>
                <p className="text-sm font-mono">{equipment.id}</p>
              </div>
            </div>
          </Card>

          <Button onClick={onClose} className="w-full">
            <X className="w-4 h-4 mr-2" />
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
