# 🎨 FRONTEND - Sistema de Gestión de Turnos

Frontend moderno y profesional construido con **React** + **Tailwind CSS** para el sistema de gestión de turnos.

---

## 📋 Características Implementadas

### ✅ Componentes Reutilizables
- **Button** - Botones con variantes (primary, secondary, outline, danger, success)
- **Input** - Campos de entrada con labels, errores e iconos
- **Card** - Tarjetas con header, content y footer
- **Modal** - Modales con overlay y animaciones
- **Badge** - Etiquetas de estado con colores
- **Loading** - Spinners de carga
- **Select** - Selectores personalizados

### ✅ Layout Completo
- **Navbar** - Barra superior con perfil y notificaciones
- **Sidebar** - Menú lateral responsive con navegación
- **Layout** - Estructura principal con routing

### ✅ Páginas Principales
- **Login** - Página de inicio de sesión completa
- **Dashboard** - Panel con estadísticas y gráficos (Recharts)
- **BookingPublic** - Wizard multi-paso para reserva pública de turnos
- **Appointments** - Gestión de turnos (stub)
- **Services** - CRUD de servicios (stub)
- **Clientes** - Base de datos de clientes (stub)
- **Empleados** - Gestión de empleados (stub)
- **Settings** - Configuración (stub)

### ✅ Funcionalidades
- Autenticación JWT con Zustand
- Gestión de estado global
- Servicio de API completo con Axios
- Interceptores para tokens y errores
- Notificaciones con React Hot Toast
- Routing con React Router
- Animaciones y transiciones suaves
- Diseño 100% responsive
- Calendario interactivo (React Calendar)
- Gráficos estadísticos (Recharts)

---

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework de UI
- **Vite** - Build tool ultra-rápido
- **Tailwind CSS** - Framework de estilos
- **React Router Dom** - Routing
- **Zustand** - State management
- **Axios** - Cliente HTTP
- **React Calendar** - Selector de fechas
- **Recharts** - Gráficos y estadísticas
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos SVG
- **date-fns** - Manejo de fechas

---

## 📁 Estructura del Proyecto

```
frontend/
├── public/                     # Archivos estáticos
├── src/
│   ├── components/
│   │   ├── auth/              # Componentes de autenticación
│   │   │   └── PrivateRoute.jsx
│   │   ├── common/            # Componentes reutilizables
│   │   │   ├── Badge.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Select.jsx
│   │   └── layout/            # Componentes de layout
│   │       ├── Layout.jsx
│   │       ├── Navbar.jsx
│   │       └── Sidebar.jsx
│   ├── pages/                 # Páginas de la aplicación
│   │   ├── Appointments.jsx
│   │   ├── BookingPublic.jsx
│   │   ├── CancelAppointment.jsx
│   │   ├── Clientes.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Empleados.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── Services.jsx
│   │   └── Settings.jsx
│   ├── services/              # Servicios de API
│   │   └── api.js
│   ├── store/                 # Estado global (Zustand)
│   │   ├── appStore.js
│   │   └── authStore.js
│   ├── utils/                 # Utilidades
│   │   └── helpers.js
│   ├── App.jsx                # Componente raíz
│   ├── index.css              # Estilos globales
│   └── main.jsx               # Punto de entrada
├── .env.example               # Variables de entorno
├── index.html                 # HTML principal
├── package.json               # Dependencias
├── postcss.config.js          # Configuración PostCSS
├── tailwind.config.js         # Configuración Tailwind
├── vite.config.js             # Configuración Vite
└── README.md                  # Este archivo
```

---

## 🚀 Instalación y Uso

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

```bash
cp .env.example .env
```

Editar `.env`:
```env
VITE_API_URL=http://localhost:5000
VITE_BUSINESS_NAME=Mi Negocio
```

### 3. Iniciar Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### 4. Construir para Producción

```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`

### 5. Preview de Producción

```bash
npm run preview
```

---

## 🎨 Personalización

### Cambiar Colores del Tema

Edita `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#TU_COLOR_AQUI',
    // ...
  }
}
```

### Cambiar Nombre del Negocio

1. Edita `.env`:
```env
VITE_BUSINESS_NAME=Tu Negocio
```

2. Actualiza `index.html`:
```html
<title>Tu Negocio - Sistema de Turnos</title>
```

---

## 📱 Páginas Principales

### 🔐 Login (`/login`)
- Formulario de inicio de sesión
- Validación de credenciales
- Redirección automática
- Credenciales de prueba visibles

### 📊 Dashboard (`/dashboard`)
- Estadísticas en tiempo real
- Gráficos con Recharts
- Turnos del día y semana
- Servicios más solicitados
- Próximos turnos

### 📅 Reserva Pública (`/reservar`)
Wizard multi-paso:
1. **Seleccionar Servicio** - Grid con todos los servicios
2. **Elegir Profesional** - Lista de empleados disponibles
3. **Seleccionar Fecha** - Calendario interactivo
4. **Elegir Hora** - Grid de horarios disponibles
5. **Completar Datos** - Formulario del cliente
6. **Confirmación** - Pantalla de éxito

### 📋 Gestión de Turnos (`/turnos`)
- Lista de todos los turnos
- Filtros por fecha, estado, empleado
- Acciones: confirmar, cancelar, completar
- Vista de calendario (pendiente)

### ✂️ Servicios (`/servicios`)
- CRUD completo de servicios
- Categorías de servicios
- Configuración de precios y duración
- Activar/desactivar servicios

### 👥 Clientes (`/clientes`)
- Base de datos de clientes
- Búsqueda y filtros
- Historial de turnos
- Estadísticas por cliente

---

## 🎯 Estado de Completitud

### ✅ Completado (100%)
- Configuración del proyecto
- Componentes reutilizables
- Layout (Navbar + Sidebar)
- Autenticación y rutas protegidas
- Store global con Zustand
- Servicio de API completo
- Utilidades y helpers
- Página de Login
- Página de Dashboard con gráficos
- Página de Reserva Pública (BookingPublic)
- Estilos globales con Tailwind
- Sistema de notificaciones

### 🚧 Páginas Stub (70% - estructura lista)
- Appointments
- Services
- Clientes
- Empleados
- Settings
- CancelAppointment

**Estas páginas tienen la estructura base y UI, solo falta conectarlas completamente con el backend mediante el servicio de API ya creado.**

---

## 🔌 Conexión con Backend

El servicio de API (`src/services/api.js`) ya está completamente configurado con todos los endpoints:

```javascript
// Ejemplo de uso
import { appointmentsAPI } from '@/services/api';

// Obtener todos los turnos
const { data } = await appointmentsAPI.getAll();

// Crear nuevo turno
await appointmentsAPI.create(turnoData);
```

**Endpoints Disponibles:**
- ✅ Auth: login, register, profile
- ✅ Appointments: CRUD + disponibilidad
- ✅ Services: CRUD + estadísticas
- ✅ Clientes: búsqueda + historial
- ✅ Dashboard: stats + gráficos

---

## 🎨 Guía de Estilos

### Colores Principales
- **Primary:** `#3b82f6` (Azul)
- **Secondary:** `#64748b` (Gris)
- **Success:** `#10b981` (Verde)
- **Warning:** `#f59e0b` (Amarillo)
- **Danger:** `#ef4444` (Rojo)

### Componentes de Ejemplo

```jsx
// Button
<Button variant="primary" size="lg" icon={Plus}>
  Crear Nuevo
</Button>

// Input
<Input 
  label="Email"
  type="email"
  icon={Mail}
  error="Email inválido"
/>

// Card
<Card>
  <Card.Header>
    <Card.Title>Título</Card.Title>
  </Card.Header>
  <Card.Content>
    Contenido
  </Card.Content>
</Card>

// Badge
<Badge variant="success">Confirmado</Badge>

// Modal
<Modal 
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Mi Modal"
>
  Contenido del modal
</Modal>
```

---

## 📦 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Preview producción
npm run preview

# Linter
npm run lint
```

---

## 🚀 Despliegue

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Variables de Entorno en Producción
Configura estas variables en tu plataforma:
- `VITE_API_URL` - URL del backend en producción

---

## 🐛 Solución de Problemas

### Error: Cannot connect to API
**Solución:** Verifica que el backend esté corriendo en el puerto 5000 y que `VITE_API_URL` esté correctamente configurado.

### Error: Module not found
**Solución:** 
```bash
rm -rf node_modules package-lock.json
npm install
```

### Estilos no se aplican
**Solución:** Verifica que el import de `index.css` esté en `main.jsx`

---

## 📝 Tareas Pendientes

Para completar el frontend al 100%:

1. **Página de Turnos**
   - [ ] Tabla con lista de turnos
   - [ ] Filtros por fecha, estado, empleado
   - [ ] Modal para crear turno (admin)
   - [ ] Botones de acción (confirmar, cancelar, completar)

2. **Página de Servicios**
   - [ ] Lista de servicios en cards
   - [ ] Modal para crear/editar servicio
   - [ ] Botón eliminar con confirmación
   - [ ] Toggle activar/desactivar

3. **Página de Clientes**
   - [ ] Tabla de clientes
   - [ ] Buscador
   - [ ] Vista detalle con historial
   - [ ] Estadísticas por cliente

4. **Página de Empleados**
   - [ ] Lista de empleados
   - [ ] Modal crear/editar empleado
   - [ ] Configuración de horarios
   - [ ] Asignación de servicios

5. **Página de Configuración**
   - [ ] Editar perfil
   - [ ] Cambiar contraseña
   - [ ] Preferencias de notificaciones
   - [ ] Configuración de horarios

6. **Página de Cancelación**
   - [ ] Validación de token
   - [ ] Mostrar detalles del turno
   - [ ] Botón de confirmación de cancelación

---

## 🎓 Recursos de Aprendizaje

- **React:** https://react.dev/
- **Tailwind CSS:** https://tailwindcss.com/
- **Vite:** https://vitejs.dev/
- **Zustand:** https://zustand-demo.pmnd.rs/
- **React Router:** https://reactrouter.com/
- **Recharts:** https://recharts.org/

---

## 🆘 Soporte

Para más información o ayuda:
- Revisa la documentación de cada tecnología
- Consulta los comentarios en el código
- Revisa los ejemplos en las páginas ya creadas

---

## 🎉 Próximos Pasos

1. **Completa las páginas stub** siguiendo los ejemplos de Dashboard y BookingPublic
2. **Conecta con el backend** usando el servicio de API
3. **Personaliza** colores y estilos según tu marca
4. **Despliega** en Vercel o Netlify
5. **Prueba** todas las funcionalidades

---

**¡El frontend está listo con las bases sólidas! Solo falta completar las páginas restantes conectándolas con el servicio de API ya configurado.** 🚀
