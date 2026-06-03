# Notas de Desarrollo - Sistema de Inventario IT

## Resumen del Proyecto

Sistema web completo de gestión de inventario de equipos IT para Farmacias Ahumada, con:
- Autenticación con roles
- Búsqueda y filtrado de equipos
- Generación de QR con datos completos
- Escaneo de QR desde webcam
- Compatible con impresoras Zebra
- Interfaz moderna y responsiva

## Stack Tecnológico

**Frontend:**
- Next.js 16 (React 19 con TypeScript)
- Tailwind CSS 4
- shadcn/ui (componentes de UI)
- Zustand (gestión de estado)

**Backend:**
- Next.js API Routes
- Almacenamiento JSON (mockup)

**Librerías QR:**
- qrcode.react (generación)
- jsqr (lectura)

## Arquitectura

### Carpeta `/app`
- `page.tsx` - Dashboard principal que orquesta todos los componentes
- `layout.tsx` - Layout raíz con metadatos
- `api/auth/` - Rutas de autenticación (login/logout)
- `api/inventario/` - API de búsqueda de equipos
- `globals.css` - Estilos globales

### Carpeta `/components`
- `login.tsx` - Pantalla de login
- `header.tsx` - Barra superior con navegación
- `inventario-table.tsx` - Tabla principal de equipos
- `qr-generator.tsx` - Modal generador de QR
- `qr-scanner.tsx` - Modal escáner de QR
- `equipment-details.tsx` - Modal detalles de equipo
- `printer-settings.tsx` - Modal configuración impresora
- `ui/*` - Componentes shadcn/ui base

### Carpeta `/lib`
- `auth-store.ts` - Store Zustand para autenticación
- `zebra-printer.ts` - Funciones para impresoras Zebra
- `utils.ts` - Utilidades de Tailwind

### Carpeta `/data`
- `users.json` - Base de datos de usuarios (mockup)
- `inventario.json` - Base de datos de equipos (mockup)

## Flujo de Autenticación

1. Usuario ingresa credenciales en `/components/login.tsx`
2. Se envía POST a `/api/auth/login` con username/password
3. API valida contra `/data/users.json`
4. Si es válido, retorna datos de usuario y establece cookie
5. Zustand actualiza estado global con usuario
6. Se redirige a dashboard

Logout:
1. POST a `/api/auth/logout`
2. Se limpia la cookie
3. Se limpia el estado de Zustand
4. Se redirige a login

## Flujo de Búsqueda de Equipos

1. Componente carga equipos desde `/api/inventario` (GET sin params)
2. Usuario ingresa búsqueda
3. Se envía GET a `/api/inventario?search=valor`
4. API filtra por: serie, usuario, marca, modelo, nombreEquipo
5. Resultados se muestran en tabla

## Flujo de QR

### Generación:
1. Usuario hace clic en "QR" en tabla
2. Se abre modal `QRGenerator` con equipo seleccionado
3. Se serializa objeto equipo a JSON
4. Se pasa a `QRCodeCanvas` de qrcode.react
5. Se genera PNG
6. Usuario puede descargar o imprimir

### Escaneo:
1. Usuario hace clic en "Escanear QR"
2. Se abre modal `QRScanner`
3. Se accede a webcam via `navigator.mediaDevices.getUserMedia()`
4. Se dibuja frame en canvas
5. Se ejecuta jsQR en cada frame
6. Cuando detecta QR, se parsea JSON
7. Se muestra información en modal

## Datos JSON

### users.json
```json
{
  "users": [
    {
      "id": "string",
      "username": "string",
      "password": "string (sin hash en mockup)",
      "name": "string",
      "role": "admin|usuario"
    }
  ]
}
```

### inventario.json
```json
{
  "inventario": [
    {
      "id": "string",
      "marca": "MAC|LENOVO|HP",
      "modelo": "string",
      "serie": "string (unique)",
      "estado": "Nuevo|Usado",
      "articulosExtras": "string",
      "uso": "string",
      "usuario": "string",
      "nombreEquipo": "string",
      "trabajando": "SI|NO",
      "localidad": "string"
    }
  ]
}
```

## Próximos Pasos para Producción

### 1. Base de Datos Real
Reemplazar JSON mockup con:
- PostgreSQL + Supabase
- MongoDB
- MySQL
Actualizar API routes para queries a DB

### 2. Autenticación Segura
- Hash de contraseñas con bcrypt
- JWT tokens en lugar de cookies simples
- Rate limiting en login
- 2FA optional

### 3. Impresora Zebra
- Crear backend para conectar a red local
- Implementar ZPL (Zebra Programming Language)
- Queue de impresión
- Historial de impresiones

### 4. Funcionalidades Adicionales
- Editar/agregar equipos desde UI
- Historial de cambios
- Exportar reportes (Excel/PDF)
- Dashboard con estadísticas
- Notificaciones de cambios
- Auditoría de usuarios

### 5. Seguridad
- HTTPS obligatorio
- CORS configurado
- Validación backend completa
- SQL injection prevention
- CSRF tokens
- Rate limiting

### 6. Deployment
- Vercel (recomendado para Next.js)
- Docker container
- CI/CD pipeline

## Deployment Rápido a Vercel

```bash
# 1. Crea cuenta en vercel.com si no tienes
# 2. Conecta tu GitHub repo
# 3. Configura variables de entorno
# 4. Deploy automático

# O deploy desde CLI:
pnpm install -g vercel
vercel
```

## Mejoras de Rendimiento

- Optimizar imágenes QR
- Lazy loading de componentes
- Caché de búsquedas
- Paginación en tabla
- Virtualization para muchos equipos

## Testing

Recomendaciones para tests:
- Jest + React Testing Library
- E2E con Playwright
- Tests de API
- Tests de autenticación

## Documentación Adicional

- README.md - Guía de usuario completa
- SETUP_WINDOWS.md - Instalación en Windows

## Notas Finales

- Sistema diseñado como MVP (Minimum Viable Product)
- Toda la lógica necesaria está implementada
- Fácil de extender y mejorar
- Código modular y reutilizable
- Bien comentado en lugares clave
- Sigue estándares de Next.js 16

---

**Última actualización**: Mayo 2026
**Versión**: 1.0.0
**Status**: MVP Completo
