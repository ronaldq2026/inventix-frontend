'use client';

import { Equipment } from '@/hooks/useInventory';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, X } from 'lucide-react';
import { useRef } from 'react';

interface Props {
  equipment: Equipment;
  onClose: () => void;
}

export default function QRModal({ equipment, onClose }: Props) {
  const qrRef = useRef(null);

  const qrData = JSON.stringify({
    marca: equipment.marca,
    modelo: equipment.modelo,
    serie: equipment.serie,
    usuario: equipment.usuario,
    nombreEquipo: equipment.nombreEquipo,
    estado: equipment.estado,
    localizacion: equipment.localizacion,
  });

  const downloadQR = () => {
    const canvas = (qrRef.current as any)?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `QR_${equipment.serie}.png`;
      link.click();
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>QR - {equipment.serie}</DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex justify-center p-6 bg-gray-50 rounded-lg">
            <div ref={qrRef}>
              <QRCodeCanvas value={qrData} size={200} level="H" includeMargin={true} />
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg text-sm space-y-2">
            <div><span className="font-semibold">Marca:</span> {equipment.marca}</div>
            <div><span className="font-semibold">Modelo:</span> {equipment.modelo}</div>
            <div><span className="font-semibold">Serie:</span> {equipment.serie}</div>
            <div><span className="font-semibold">Usuario:</span> {equipment.usuario}</div>
            <div><span className="font-semibold">Estado:</span> {equipment.estado}</div>
          </div>

          <div className="flex gap-2">
            <Button onClick={downloadQR} className="flex-1 bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Descargar QR
            </Button>
            <Button onClick={onClose} variant="outline" className="flex-1">
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
