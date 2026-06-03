# Sistema de Inventario IT - Farmacias Ahumada

## Descripción

Sistema web de gestión de inventario de equipos IT (Computadores MAC, LENOVO, HP) para Farmacias Ahumada. Incluye autenticación con roles (admin/usuario), búsqueda de equipos, generación de códigos QR imprimibles con impresoras Zebra, y escaneo de QR desde dispositivos móviles.

## Características

- **Autenticación**: Login seguro con roles de usuario (admin/usuario)
- **Gestión de Inventario**: Tabla completa con búsqueda y filtrado de equipos
- **Generación de QR**: Crear QR con toda la información del equipo
- **Impresión**: Compatibilidad con impresoras Zebra
- **Escaneo de QR**: Leer QR desde webcam/celular
- **Detalles de Equipo**: Ver información completa de cada dispositivo
- **Interfaz Moderna**: Diseño responsivo y fácil de usar

## Requisitos

- Node.js v24 (instalado en tu laptop Windows)
- npm o pnpm como gestor de paquetes
- Navegador web moderno (Chrome, Firefox, Edge)

## Instalación

### 1. Clonar o descargar el proyecto

```bash
# Si tienes Git instalado:
git clone <tu-repositorio>
cd proyecto-inventario

# O descargar el ZIP y extraer
```

### 2. Instalar dependencias

```bash
# Usando pnpm (recomendado)
pnpm install

# O usando npm
npm install

# O usando yarn
yarn install
```

### 3. Ejecutar en desarrollo

```bash
# Con pnpm
pnpm dev

# Con npm
npm run dev

# Con yarn
yarn dev
```

El servidor se ejecutará en: **http://localhost:3000**

## Credenciales de Prueba

### Admin
- Usuario: `admin`
- Contraseña: `admin123`

### Usuario Estándar
- Usuario: `usuario`
- Contraseña: `usuario123`

## Uso

### 1. Iniciar Sesión
- Ingresa con una de las credenciales de prueba
- Se abrirá el dashboard de inventario

### 2. Ver Inventario
- La tabla muestra todos los equipos disponibles
- Puedes ver columnas como: Marca, Modelo, Serie, Estado, Usuario, etc.

### 3. Buscar Equipos
- Usa el campo de búsqueda para filtrar por:
  - Número de serie
  - Usuario propietario
  - Marca del equipo
  - Modelo
  - Nombre del equipo

### 4. Generar QR
- Haz clic en el botón **"QR"** en la fila del equipo
- Se abre un modal con el código QR
- Opciones:
  - **Descargar**: Guarda la imagen PNG
  - **Imprimir**: Abre el diálogo de impresión para impresora Zebra
  - **Cerrar**: Cierra el modal

### 5. Escanear QR
- Haz clic en **"Escanear QR"** en la barra superior
- Apunta la cámara hacia el código QR
- El sistema decodificará automáticamente y mostrará los detalles
- Los datos incluyen: marca, modelo, serie, usuario, estado, localidad

### 6. Ver Detalles Completos
- Haz clic en el icono de ojo en cada fila
- Se muestra un modal con toda la información del equipo
- Información organizada en tarjetas por categoría:
  - Información del Equipo
  - Usuario
  - Estado
  - Ubicación
  - Información Adicional

### 7. Cerrar Sesión
- Haz clic en tu nombre de usuario en la esquina superior derecha
- Selecciona **"Cerrar Sesión"**

## Estructura del Proyecto

```
├── app/
│   ├── api/
│   │   └── auth/               # APIs de autenticación
│   │   └── inventario/         # API de inventario
│   ├── page.tsx                # Página principal (dashboard)
│   ├── layout.tsx              # Layout raíz
│   └── globals.css             # Estilos globales
├── components/
│   ├── login.tsx               # Componente de login
│   ├── header.tsx              # Barra superior
│   ├── inventario-table.tsx    # Tabla de equipos
│   ├── qr-generator.tsx        # Generador de QR
│   ├── qr-scanner.tsx          # Escáner de QR
│   ├── equipment-details.tsx   # Detalles de equipo
│   └── ui/                     # Componentes shadcn/ui
├── data/
│   ├── users.json              # Datos de usuarios
│   └── inventario.json         # Datos de equipos
├── lib/
│   ├── auth-store.ts           # Store de Zustand para auth
│   └── utils.ts                # Utilidades
└── package.json
```

## Datos de Inventario

Los equipos están almacenados en `/data/inventario.json`. Cada equipo contiene:

```json
{
  "id": "1",
  "marca": "MAC",
  "modelo": "Apple M2",
  "serie": "JLW729NVY",
  "estado": "Usado",
  "articulosExtras": "Ninguno",
  "uso": "M.U.C",
  "usuario": "Laura Guarino",
  "nombreEquipo": "lgarino-nb",
  "trabajando": "SI",
  "localidad": "CAF"
}
```

## Impresión con Impresora Zebra

### Pasos para imprimir en Windows:

1. **Asegúrate de tener la impresora Zebra instalada y conectada**

2. **Desde el sistema**:
   - Haz clic en "Generar QR" para un equipo
   - Selecciona "Imprimir"
   - En el diálogo, elige tu impresora Zebra
   - Ajusta los márgenes si es necesario
   - Confirma la impresión

3. **Alternativa: Descargar e imprimir después**:
   - Haz clic en "Descargar" en el modal de QR
   - Se guardará un PNG en tu carpeta de Descargas
   - Luego puedes imprimirlo desde cualquier aplicación

## Escaneo de QR

### Desde Celular:
1. Abre tu navegador mobile y ve a la URL del servidor
2. Inicia sesión
3. Haz clic en "Escanear QR"
4. Apunta la cámara hacia el código QR
5. Los datos se mostrarán automáticamente

### Notas:
- Requiere permisos de cámara en el navegador
- Funciona mejor en buena iluminación
- Compatible con Android Chrome, iOS Safari, etc.

## Desarrollo y Extensión

### Agregar nuevos equipos
Edita `/data/inventario.json` y agrega un nuevo objeto con la estructura requerida.

### Agregar nuevos usuarios
Edita `/data/users.json` y agrega nuevos usuarios con rol `admin` o `usuario`.

### Modificar estilos
- Los estilos usan Tailwind CSS
- Archivos principales: `app/globals.css` y componentes individuales
- Esquema de colores: Azul (#2563EB) como color primario

### Backend en Producción
Para producción, reemplaza los archivos JSON con una base de datos real:
- Supabase
- MongoDB
- PostgreSQL
- MySQL

## Solución de Problemas

### El navegador no abre automáticamente
- Ve manualmente a `http://localhost:3000`

### Error de permisos de cámara en el scanner
- Verifica que has permitido acceso a la cámara al navegador
- Algunos navegadores requieren HTTPS en producción

### La búsqueda no funciona
- Asegúrate de que el archivo JSON tiene el formato correcto
- Revisa la consola del navegador (F12) para ver errores

### Impresora Zebra no funciona
- Verifica que la impresora está instalada en Windows
- Prueba imprimiendo desde Notepad primero
- En el navegador, selecciona la impresora correcta en el diálogo de impresión

## Notas de Seguridad

**IMPORTANTE**: Este es un mockup/prototipo. Para producción:

1. **Autenticación**: Implementar JWT y sesiones seguras
2. **Base de datos**: Usar una base de datos real con RLS
3. **Contraseñas**: Nunca guardar contraseñas en texto plano
4. **HTTPS**: Obligatorio en producción
5. **Validación**: Implementar validación backend completa

## Tecnologías Utilizadas

- **Next.js 16**: Framework React con SSR
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos utilitarios
- **shadcn/ui**: Componentes de UI
- **Zustand**: Gestión de estado
- **qrcode.react**: Generación de QR
- **jsqr**: Lectura de QR

## Licencia

Desarrollado para Farmacias Ahumada

## Soporte

Para reportar bugs o sugerencias, contacta al equipo de desarrollo.

---

**Última actualización**: Mayo 2026
**Versión**: 1.0.0
