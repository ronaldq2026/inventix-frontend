'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Printer, X } from 'lucide-react';
import { getPrinterConfig, savePrinterConfig } from '@/lib/zebra-printer';

interface PrinterSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrinterSettings({ isOpen, onClose }: PrinterSettingsProps) {
  const [ip, setIp] = useState('');
  const [port, setPort] = useState('9100');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const config = getPrinterConfig();
      setIp(config.ip);
      setPort(config.port.toString());
      setSaved(false);
    }
  }, [isOpen]);

  const handleSave = () => {
    savePrinterConfig(ip, parseInt(port));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Printer className="w-5 h-5" />
            Configurar Impresora Zebra
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Card className="p-4 bg-blue-50">
            <p className="text-sm text-gray-700">
              Configura los parámetros de tu impresora Zebra para imprimir
              códigos QR desde este sistema.
            </p>
          </Card>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Dirección IP</label>
            <Input
              type="text"
              placeholder="192.168.1.100"
              value={ip}
              onChange={(e) => setIp(e.target.value)}
            />
            <p className="text-xs text-gray-600">
              Ejemplo: 192.168.1.100 (IP de tu impresora Zebra)
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium">Puerto</label>
            <Input
              type="number"
              placeholder="9100"
              value={port}
              onChange={(e) => setPort(e.target.value)}
            />
            <p className="text-xs text-gray-600">
              Puerto por defecto: 9100
            </p>
          </div>

          <Card className="p-3 bg-yellow-50 border-yellow-200">
            <p className="text-xs text-yellow-800 font-medium">
              Para encontrar la IP de tu impresora:
            </p>
            <ol className="text-xs text-yellow-800 list-decimal list-inside mt-2 space-y-1">
              <li>Presiona el botón de menú en la impresora</li>
              <li>Selecciona "Configuración de Red"</li>
              <li>Busca "Dirección IP"</li>
              <li>O imprime una página de configuración</li>
            </ol>
          </Card>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={handleSave}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {saved ? '✓ Guardado' : 'Guardar Configuración'}
            </Button>
            <Button onClick={onClose} variant="ghost" className="flex-1">
              <X className="w-4 h-4 mr-2" />
              Cerrar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
