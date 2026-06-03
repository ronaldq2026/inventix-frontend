'use client';

import { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Camera, X, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface QRScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (data: any) => void;
}

export function QRScanner({ isOpen, onClose, onScan }: QRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const startCamera = async () => {
      try {
        setError('');
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsScanning(true);
        }
      } catch (err) {
        setError(
          'No se pudo acceder a la cámara. Verifica los permisos del navegador.'
        );
        console.error('Error al acceder a cámara:', err);
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isScanning || !videoRef.current) return;

    const interval = setInterval(() => {
      scanQRCode();
    }, 500);

    return () => clearInterval(interval);
  }, [isScanning]);

  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = context.getImageData(
      0,
      0,
      canvas.width,
      canvas.height
    );

    const code = jsQR(imageData.data, imageData.width, imageData.height);

    if (code && code.data) {
      try {
        const data = JSON.parse(code.data);
        setScannedData(data);
        setIsScanning(false);
        onScan(data);
      } catch (e) {
        // No es JSON válido, ignorar
      }
    }
  };

  const handleClose = () => {
    setScannedData(null);
    setIsScanning(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Escanear QR</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!scannedData ? (
            <>
              <div className="relative bg-black rounded-lg overflow-hidden aspect-square">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
                <canvas ref={canvasRef} className="hidden" />

                {/* Scanner frame */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-64 h-64 border-2 border-green-500 rounded-lg" />
                </div>
              </div>

              <p className="text-sm text-gray-600 text-center">
                Apunta la cámara hacia el código QR
              </p>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center mb-4">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>

              <Card className="p-4 bg-green-50">
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-semibold">Marca:</span> {scannedData.marca}
                  </div>
                  <div>
                    <span className="font-semibold">Modelo:</span> {scannedData.modelo}
                  </div>
                  <div>
                    <span className="font-semibold">Serie:</span> {scannedData.serie}
                  </div>
                  <div>
                    <span className="font-semibold">Usuario:</span>{' '}
                    {scannedData.usuario}
                  </div>
                  <div>
                    <span className="font-semibold">Estado:</span> {scannedData.estado}
                  </div>
                  <div>
                    <span className="font-semibold">Localidad:</span>{' '}
                    {scannedData.localidad}
                  </div>
                </div>
              </Card>

              <Button onClick={handleClose} className="w-full bg-green-600">
                Entendido
              </Button>
            </div>
          )}

          {!scannedData && (
            <Button onClick={handleClose} variant="ghost" className="w-full">
              <X className="w-4 h-4 mr-2" />
              Cerrar
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
