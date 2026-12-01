# DEPORTEX — Sistema de Préstamo de Material Deportivo (Web)

Proyecto B del Proyecto Final Integrador (9° Cuatrimestre IDGS, UTR).
SPA en **React + Vite** que consume la API RESTful protegida con **doble JWT**.

**URL desplegada:** _pega aquí la URL de Vercel/Netlify/Render_
**Diseño Figma:** _pega aquí el enlace_

## Stack

- React 19 + Vite
- React Router DOM (rutas protegidas por rol)
- Tailwind CSS 4
- Sesión en `localStorage` + Context API (`AuthContext`)

## Instalación

```bash
git clone https://github.com/Maurix2005/Sports_page-web.git
cd Sports_page-web
npm install
cp .env.example .env   # y completa los valores
npm run dev
```

### Variables de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_API_BASE_URL` | URL base de la API, incluyendo `/api` |
| `VITE_API_APP_TOKEN` | JWT de la aplicación cliente (`x-api-token`) |

### Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | Linter (oxlint) |

## Seguridad (doble JWT)

Todas las peticiones pasan por `src/services/apiClient.js` (`apiFetch`), que envía:

- `x-api-token`: token de la aplicación cliente.
- `Authorization: Bearer <token>`: token del usuario obtenido en el login.

Manejo de errores: **401** limpia la sesión y redirige a `/login`; **403** muestra
alerta de acceso restringido; **404** y **500** muestran mensajes claros.
Las rutas de administrador están protegidas por rol (`ADMIN` vs `USER`).

## Pantallas

| Ruta | Rol | Descripción |
| --- | --- | --- |
| `/login`, `/register` | Público | Inicio de sesión y registro |
| `/inventory` | USER / ADMIN | Inventario con filtros y solicitud de préstamo |
| `/my-loans` | USER | Préstamos activos e historial |
| `/admin/items` | ADMIN | Alta y edición de ítems |
| `/admin/reception` | ADMIN | Recepción de material |
| `/admin/users` | ADMIN | Gestión de usuarios y roles |

## Estructura

```
src/
├── components/   # NavBar, ProtectedRoute, ItemCard, RequestLoan
├── config/       # ENV.js (variables de entorno)
├── context/      # AuthContext (sesión y rol)
├── pages/        # Login, Register, User/, Admin/
├── services/     # apiClient.js (cliente HTTP genérico)
└── utils/        # constants.js, formatters.js
```

## Flujo de trabajo (GitFlow)

- `main`: versión estable/producción.
- `develop`: integración.
- `feature/*`: nuevas funcionalidades (PR hacia `develop`).
- `fix/*`: correcciones.

## Despliegue

Desplegado en Vercel. `vercel.json` redirige todas las rutas a `index.html`
para que las rutas SPA no devuelvan 404 al recargar. Configura las variables
`VITE_API_BASE_URL` y `VITE_API_APP_TOKEN` en el panel de la plataforma.

## Equipo

_Nombres de los integrantes._
