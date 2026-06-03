# Guía Rápida - Windows + Node v24

## Instalación Rápida en Windows

### Paso 1: Clonar o Descargar el Proyecto
```bash
# Abre Command Prompt (cmd) o PowerShell

# Navega a tu carpeta de proyectos
cd C:\Users\[TuUsuario]\Documents\Proyectos

# Si tienes Git instalado, clona el repositorio
git clone <url-del-repositorio>

# O descarga el ZIP y extrae la carpeta
```

### Paso 2: Navegar a la Carpeta del Proyecto
```bash
cd proyecto-inventario
```

### Paso 3: Instalar Dependencias
```bash
# Usando pnpm (recomendado con Node v24)
pnpm install

# O si prefieres npm
npm install
```

**Tiempo estimado**: 3-5 minutos

### Paso 4: Ejecutar el Servidor
```bash
# Con pnpm
pnpm dev

# O con npm
npm run dev
```

### Paso 5: Acceder al Sistema
1. Abre tu navegador (Chrome, Firefox, Edge)
2. Ve a: **http://localhost:3000**
3. Usa estas credenciales para probar:
   - Usuario: `admin` | Contraseña: `admin123`
   - O: Usuario: `usuario` | Contraseña: `usuario123`

## Solución de Problemas en Windows

### Error: "pnpm no está reconocido"
```bash
# Instala pnpm globalmente
npm install -g pnpm

# Verifica la instalación
pnpm --version
```

### Error: "node no está reconocido"
```bash
# Verifica que Node v24 está instalado
node --version

# Si no aparece, descarga desde: https://nodejs.org/
# Instala e reinicia Command Prompt/PowerShell
```

### Puerto 3000 ya está en uso
```bash
# Opción 1: Ejecutar en otro puerto
pnpm dev -- -p 3001

# Opción 2: Liberar el puerto (PowerShell como admin)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
pnpm dev
```

### Permisos de Cámara (para Scanner QR)
- En Edge: Configuración > Privacidad > Cámara > Permite el acceso
- En Chrome: Configuración > Privacidad y seguridad > Permisos > Cámara > Permite
- En Firefox: about:preferences > Privacidad > Permisos > Cámara

## Impresora Zebra en Windows

### Antes de Imprimir

1. **Instala la Impresora Zebra en Windows**:
   - Ve a: Configuración > Dispositivos > Impresoras y escáneres
   - Haz clic en "Agregar impresora"
   - Busca tu modelo Zebra
   - Sigue las instrucciones del instalador

2. **Obtén la IP de la Impresora**:
   - Presiona el botón de menú en la impresora
   - Ve a "Configuración de Red"
   - Busca "Dirección IP" (ej: 192.168.1.100)
   - O imprime una página de configuración

### Configurar en el Sistema

1. Abre la aplicación y ve al dashboard
2. Haz clic en tu nombre de usuario en la esquina superior derecha
3. Selecciona "Configurar Impresora"
4. Ingresa:
   - **IP**: La dirección IP de tu impresora (ej: 192.168.1.100)
   - **Puerto**: 9100 (por defecto)
5. Haz clic en "Guardar Configuración"

### Imprimir QR

1. Encuentra un equipo en la tabla
2. Haz clic en el botón "QR" (código QR)
3. Se abre un modal con el código
4. Opción 1: Haz clic en "Imprimir" y selecciona tu impresora Zebra
5. Opción 2: Haz clic en "Descargar" y imprime el PNG después

## Estructura de Carpetas

```
C:\Users\[TuUsuario]\Documents\Proyectos\proyecto-inventario\
├── app/
│   ├── api/                    # APIs backend
│   ├── page.tsx                # Dashboard principal
│   └── layout.tsx
├── components/
│   ├── login.tsx               # Pantalla de login
│   ├── header.tsx              # Barra superior
│   ├── inventario-table.tsx    # Tabla de equipos
│   ├── qr-generator.tsx        # Generador QR
│   ├── qr-scanner.tsx          # Escáner QR
│   └── printer-settings.tsx    # Config impresora
├── data/
│   ├── users.json              # Datos de usuarios
│   └── inventario.json         # Datos de equipos
├── lib/
│   ├── auth-store.ts           # Gestión de estado
│   └── zebra-printer.ts        # Funciones impresora
├── package.json
└── README.md
```

## Agregar Equipos Nuevos

1. Abre `/data/inventario.json` en un editor de texto (Notepad, VSCode, etc.)
2. Encuentra el último equipo en el array
3. Agrega una coma después del último equipo
4. Copia este template y llena los datos:

```json
{
  "id": "11",
  "marca": "LENOVO",
  "modelo": "ThinkPad E14",
  "serie": "PF43EXAMPLE",
  "estado": "Usado",
  "articulosExtras": "Ninguno",
  "uso": "M.U.C",
  "usuario": "Nombre del Usuario",
  "nombreEquipo": "usuario-nb",
  "trabajando": "SI",
  "localidad": "CAF"
}
```

5. Guarda el archivo (Ctrl+S)
6. El sistema se actualizará automáticamente

## Agregar Nuevos Usuarios

1. Abre `/data/users.json`
2. Agrega antes del último `}` del array:

```json
{
  "id": "4",
  "username": "nuevo_usuario",
  "password": "contraseña123",
  "name": "Nombre Completo",
  "role": "usuario"
}
```

3. Para admins, usa `"role": "admin"`
4. Guarda y listo

## Comandos Útiles

```bash
# Ver logs en tiempo real
pnpm dev

# Compilar para producción
pnpm build

# Ver versión de Node
node -v

# Ver versión de pnpm
pnpm -v

# Limpiar caché e instalar de nuevo
pnpm store prune
pnpm install

# Matar el proceso en el puerto 3000
netstat -ano | findstr :3000
taskkill /PID <número> /F
```

## Tips para Windows

1. **Usa PowerShell Core** - Es más potente que cmd.exe
2. **WSL2** - Si quieres experiencia de Linux en Windows
3. **Notepad++** - Para editar archivos JSON fácilmente
4. **Visual Studio Code** - Descárgalo gratis para mejor experiencia

## Soporte

Si tienes problemas:

1. Revisa el README.md principal para más detalles
2. Abre DevTools (F12) y revisa la consola de errores
3. Verifica los logs del servidor en PowerShell/cmd
4. Contacta al equipo de desarrollo

---

**Última actualización**: Mayo 2026
**Versión**: 1.0.0
