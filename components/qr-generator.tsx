'use client';

import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Download, Printer, X } from 'lucide-react';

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

interface QRGeneratorProps {
  equipment: Equipment | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QRGenerator({ equipment, isOpen, onClose }: QRGeneratorProps) {
  const qrRef = useRef<HTMLDivElement>(null);

  if (!equipment) return null;

  // Crear los datos del QR en formato JSON
  const qrData = JSON.stringify({
    marca: equipment.marca,
    modelo: equipment.modelo,
    serie: equipment.serie,
    estado: equipment.estado,
    usuario: equipment.usuario,
    nombreEquipo: equipment.nombreEquipo,
    localidad: equipment.localidad,
    timestamp: new Date().toISOString(),
  });

  const handleDownload = () => {
    const element = qrRef.current?.querySelector('canvas') as HTMLCanvasElement;
    if (element) {
      const link = document.createElement('a');
      link.href = element.toDataURL('image/png');
      link.download = `QR_${equipment.serie}.png`;
      link.click();
    }
  };

  const handlePrint = () => {
    const element = qrRef.current?.querySelector('canvas') as HTMLCanvasElement;
    if (element) {
      const printWindow = window.open('', '', 'height=400,width=400');
      printWindow?.document.write(
        '<img src="' + element.toDataURL() + '" />'
      );
      printWindow?.document.close();
      printWindow?.print();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Generar QR - {equipment.serie}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* QR Code */}
          <div className="flex justify-center p-6 bg-gray-50 rounded-lg" ref={qrRef}>
            <QRCodeCanvas
              value={qrData}
              size={256}
              level="H"
              includeMargin={true}
            />
          </div>

          {/* Equipment Info */}
          <Card className="p-4 bg-blue-50">
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold">Marca:</span> {equipment.marca}
              </div>
              <div>
                <span className="font-semibold">Modelo:</span> {equipment.modelo}
              </div>
              <div>
                <span className="font-semibold">Serie:</span> {equipment.serie}
              </div>
              <div>
                <span className="font-semibold">Usuario:</span> {equipment.usuario}
              </div>
              <div>
                <span className="font-semibold">Estado:</span> {equipment.estado}
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              onClick={handleDownload}
              variant="outline"
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </Button>
            <Button
              onClick={handlePrint}
              variant="outline"
              className="flex-1"
            >
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
            <Button
              onClick={onClose}
              variant="ghost"
              className="flex-1"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-xs text-gray-600 text-center">
            Imprime este QR con tu impresora Zebra o descárgalo para imprimir después.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
