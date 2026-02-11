# Boxful App

Aplicación web desarrollada con Next.js para la gestión de órdenes de envío con soporte para Cobro Contra Entrega (COD) y visualización de historial

## Tabla de contenidos

- [Descripción](#descripción)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Variables de entorno](#variables-de-entorno)
- [Ejecución del proyecto](#ejecución-del-proyecto)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Funcionalidades implementadas](#funcionalidades-implementadas)
- [Características extras](#características-extras)
- [Scripts disponibles](#scripts-disponibles)
- [Tecnologías utilizadas](#tecnologías-utilizadas)

---

## Descripción

Esta aplicación frontend proporciona las siguientes funcionalidades:

- Registro e inicio de sesión de usuarios
- Creación de órdenes de envío con formularios multi-paso
- Soporte para órdenes con Cobro Contra Entrega (COD)
- Historial de órdenes con filtros por estado, tipo y rango de fechas
- Exportación de órdenes a CSV
- Visualización del monto total de liquidación
- Protección de rutas mediante middleware (autenticación)
- Dashboard con sidebar de navegación

---

## Requisitos previos

- Node.js v20.x o superior (recomendado: v20.18.0 LTS)
- pnpm v10.x o superior
- Backend API (Boxful API) ejecutándose

---

## Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd boxful-app
```

2. Instalar dependencias:

```bash
pnpm install
```

3. Configurar las variables de entorno:

```bash
cp .env.example .env.local
```

4. Editar el archivo `.env.local` con los valores correspondientes a tu entorno.

---

## Variables de entorno

| Variable              | Descripción                             | Ejemplo                 |
| --------------------- | --------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL` | URL base de la API backend (Boxful API) | `http://localhost:5000` |

### Ejemplo de `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

> **Nota:** La variable `NEXT_PUBLIC_API_URL` es utilizada tanto en el cliente como en el servidor (Server Actions) para comunicarse con la API backend.

---

## Ejecución del proyecto

### Modo desarrollo

```bash
pnpm dev
```

La aplicación estará disponible en: `http://localhost:3000`

### Modo producción

```bash
pnpm build
pnpm start
```

---

## Estructura del proyecto

```
app/
  layout.tsx                  # Layout raíz (fuentes, providers globales)
  page.tsx                    # Página de inicio
  globals.css                 # Estilos globales (Tailwind CSS)
  (auth)/                     # Grupo de rutas de autenticación
    layout.tsx                # Layout para páginas de auth
    login/
      page.tsx                # Página de inicio de sesión
    register/
      page.tsx                # Página de registro de usuario
  (dashboard)/                # Grupo de rutas del dashboard (protegidas)
    layout.tsx                # Layout con sidebar y contenido principal
    orders/
      new/
        page.tsx              # Formulario multi-paso para crear órdenes
      history/
        page.tsx              # Historial de órdenes con filtros y tabla
  api/
    auth/
      me/
        route.ts              # Route Handler para obtener usuario actual
  components/
    ant-config-provider.tsx   # Configuración del tema de Ant Design
    auth/
      confirm-phone-number.tsx # Modal de confirmación de teléfono
    dashboard/
      dashboard-sidebar.tsx   # Sidebar de navegación del dashboard
      dashboard-content.tsx   # Contenedor del contenido principal
    orders/
      header-account-summary.tsx # Resumen de cuenta (monto de liquidación)
      order-data-step.tsx     # Paso 1: Datos de la orden
      products-step.tsx       # Paso 2: Productos/paquetes
      order-sent-modal.tsx    # Modal de confirmación de orden enviada
    providers/
      auth-provider.tsx       # Provider de autenticación (Context + TanStack Query)
      query-provider.tsx      # Provider de TanStack Query
    ui/
      phone-input.tsx         # Input de teléfono con código de país
  lib/
    api/
      client.ts               # Cliente HTTP con Axios (interceptores, auth)
      index.ts                # Barrel exports
      types/
        auth.ts               # Tipos de autenticación (User, LoginRequest, etc.)
        orders.ts             # Tipos de órdenes (Order, Customer, PackageItem, etc.)
    auth/
      actions.ts              # Server Actions (login, register, logout)
      constants.ts            # Constantes de autenticación (cookies)
    constants/
      locations.ts            # Departamentos y municipios de El Salvador
    hooks/
      use-api-client.ts       # Hook para obtener cliente API autenticado
      use-auth.ts             # Hooks de autenticación (useLogin, useRegister, useLogout)
      use-current-user.ts     # Hook para obtener el usuario actual
      use-orders.ts           # Hooks CRUD de órdenes (useOrders, useCreateOrder, etc.)
      use-settlement-amount.ts # Hook para monto total de liquidación
    schemas/
      auth.ts                 # Esquemas de validación Zod para auth
      order.ts                # Esquemas de validación Zod para órdenes
proxy.ts                      # Middleware de protección de rutas
```

---

## Funcionalidades implementadas

### Autenticación

- Registro de usuarios con validación de formulario multi-campo
- Inicio de sesión con email y contraseña
- Cierre de sesión con limpieza de cookies
- Almacenamiento de token JWT en cookies httpOnly via Server Actions
- Provider de autenticación global con TanStack Query
- Middleware para protección de rutas y redirección automática

### Gestión de órdenes

- Formulario multi-paso para creación de órdenes
- Soporte para órdenes COD (Cobro Contra Entrega) con monto esperado
- Validación completa de formularios con Zod y React Hook Form

### Historial de órdenes

- Tabla con listado de todas las órdenes del usuario
- Filtros por estado (Pendiente / Entregada)
- Filtros por tipo de orden (COD / No COD)
- Filtro por rango de fechas
- Exportación de órdenes filtradas a archivo CSV

### Liquidaciones

- Visualización del monto total de liquidación en el header del dashboard
- Consumo del endpoint de liquidación de la API backend

---

## Características extras

- Formularios multi-paso con navegación y validación por paso
- Validación robusta con Zod v4 y React Hook Form
- UI component library completa con Ant Design v6
- Estilos con Tailwind CSS v4 + CSS Modules
- Manejo de estado del servidor con TanStack Query (cache, invalidación, refetch)
- Cliente HTTP tipado con Axios e interceptores
- Server Actions de Next.js para manejo seguro de autenticación
- Middleware de protección de rutas (redirect a login / dashboard)
- Arquitectura modular con separación de concerns (hooks, schemas, types, providers)
- Catálogo completo de departamentos y municipios de El Salvador
- Tema personalizado con Ant Design ConfigProvider

---

## Scripts disponibles

| Comando      | Descripción                               |
| ------------ | ----------------------------------------- |
| `pnpm dev`   | Iniciar en modo desarrollo con hot-reload |
| `pnpm build` | Compilar el proyecto para producción      |
| `pnpm start` | Iniciar en modo producción                |
| `pnpm lint`  | Ejecutar ESLint                           |

---

## Tecnologías utilizadas

- Next.js v16
- React v19
- TypeScript v5
- Ant Design v6
- Tailwind CSS v4
- TanStack Query v5
- React Hook Form v7
- Zod v4
- Axios
- Day.js
- pnpm v10
