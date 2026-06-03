/**
 * Utilidades para impresión con impresoras Zebra
 * Compatible con ZPL (Zebra Programming Language)
 */

interface QRData {
  marca: string;
  modelo: string;
  serie: string;
  estado: string;
  usuario: string;
  nombreEquipo: string;
  localidad: string;
  timestamp?: string;
}

/**
 * Genera comandos ZPL para imprimir con impresora Zebra
 * @param qrImageBase64 - Imagen base64 del QR
 * @param data - Datos del equipo
 * @returns String con comandos ZPL
 */
export function generateZPLCommands(
  qrImageBase64: string,
  data: QRData
): string {
  const zpl = `^XA
^MMT
^PW800
^LL400

^FO50,50^GFA,400,400,10,
${qrImageBase64}
^FS

^FO450,50^A0N,25,25^FDFARMACIAS AHUMADA^FS
^FO450,80^A0N,20,20^FDInventario IT^FS

^FO450,120^A0N,18,18^FD${data.marca} ${data.modelo}^FS
^FO450,145^A0N,16,16^FDSerie: ${data.serie}^FS
^FO450,170^A0N,16,16^FD${data.usuario}^FS
^FO450,195^A0N,16,16^FDEquipo: ${data.nombreEquipo}^FS

^FO50,250^A0N,18,18^FDEstado: ${data.estado}^FS
^FO50,280^A0N,18,18^FDLocalidad: ${data.localidad}^FS

^XZ`;

  return zpl;
}

/**
 * Envía comandos ZPL a la impresora Zebra
 * @param printerIP - IP de la impresora Zebra
 * @param printerPort - Puerto de la impresora (default: 9100)
 * @param zplCommands - Comandos ZPL a ejecutar
 */
export async function sendToZebraPrinter(
  printerIP: string,
  printerPort: number = 9100,
  zplCommands: string
): Promise<void> {
  try {
    // En un ambiente real, se usaría una API backend para conectar a la impresora
    // Este ejemplo es ilustrativo
    console.log(`Enviando a impresora Zebra en ${printerIP}:${printerPort}`);
    console.log('Comandos ZPL:', zplCommands);

    // Aquí iría la llamada real a la impresora
    // const response = await fetch(`http://${printerIP}:${printerPort}`, {
    //   method: 'POST',
    //   body: zplCommands,
    // });
  } catch (error) {
    console.error('Error al conectar con impresora Zebra:', error);
    throw error;
  }
}

/**
 * Obtiene la configuración de impresora desde localStorage
 */
export function getPrinterConfig(): {
  ip: string;
  port: number;
} {
  const saved = localStorage.getItem('zebraPrinterConfig');
  return saved
    ? JSON.parse(saved)
    : { ip: 'localhost', port: 9100 };
}

/**
 * Guarda la configuración de impresora en localStorage
 */
export function savePrinterConfig(ip: string, port: number): void {
  localStorage.setItem('zebraPrinterConfig', JSON.stringify({ ip, port }));
}
