# PeluquerIA - Platform

Sistema de gestión para peluquerías desarrollado con **Next.js 16**, diseñado para administrar citas, personal y servicios de manera eficiente.

## 🛠️ Tech Stack

El proyecto utiliza las siguientes tecnologías principales:

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Lenguaje**: TypeScript
-   **Base de Datos**: MySQL (gestionada con [Prisma ORM](https://www.prisma.io/))
-   **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Componentes UI**: React 19, Lucide React (iconos), Framer Motion (animaciones)
-   **Autenticación**: JOSE (JWT stateless)
-   **Email**: Nodemailer (Gmail)

## 📋 Prerrequisitos

Asegúrate de tener instalado lo siguiente en tu entorno local:

-   [Node.js](https://nodejs.org/) (v18 o superior recomendado)
-   una base de datos **MySQL** corriendo localmente o en un servicio en la nube.

## 🚀 Instalación y Configuración

Sigue estos pasos para poner en marcha el proyecto:

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd Peluqueria
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto copiando el siguiente ejemplo. Asegúrate de ajustar los valores según tu entorno local.

```env
# .env

# Conexión a la base de datos MySQL
DATABASE_URL="mysql://usuario:password@localhost:3306/peluqueria"

# Secreto para firmar los tokens de sesión (JWT)
AUTH_SECRET="tu-secreto-super-seguro"

# Credenciales para el usuario administrador por defecto
ADMIN_USER="admin"
ADMIN_PASSWORD="password123"

# Configuración de Gmail (para notificaciones)
# Nota: Para GMAIL_APP_PASSWORD necesitas generar una contraseña de aplicación en tu cuenta de Google.
GMAIL_USER="tu-email@gmail.com"
GMAIL_APP_PASSWORD="tu-app-password"

# Google Calendar (Opcional - Configuración futura)
# GOOGLE_CLIENT_ID="..."
# GOOGLE_CLIENT_SECRET="..."
```

### 4. Configurar la Base de Datos

Ejecuta las migraciones de Prisma para crear las tablas en tu base de datos MySQL y poblarla con datos iniciales (seed).

```bash
# Generar el cliente de Prisma
npx prisma generate

# Sincronizar el esquema con la base de datos
npx prisma db push

# (Opcional) Poblar la base de datos con datos de prueba
npx prisma db seed
```

> **Nota**: El comando `seed` ejecutará el script definido en `prisma/seed.js`.

## 🏃‍♂️ Ejecutar el proyecto

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## 📜 Scripts Disponibles

En el `package.json` encontrarás los siguientes scripts:

-   `npm run dev`: Inicia el servidor de desarrollo.
-   `npm run build`: Compila la aplicación para producción.
-   `npm run start`: Inicia el servidor de producción.
-   `npm run lint`: Ejecuta el linter (ESLint).

## 📁 Estructura del Proyecto

-   `/app`: Rutas y páginas de la aplicación (Next.js App Router).
-   `/components`: Componentes reutilizables de React.
-   `/lib`: Utilidades, configuración de autenticación, email, etc.
-   `/prisma`: Esquema de la base de datos y scripts de seed.
-   `/public`: Archivos estáticos.
