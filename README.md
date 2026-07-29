# Administración de Tareas JCQ

Aplicación web separada en dos proyectos independientes:

- `frontend/`: React + TypeScript + Vite.
- `backend/`: Node.js + Express + TypeScript + Prisma.
- Base de datos: PostgreSQL.

## Estructura

```text
task-manager-reactv44/
├── backend/
│   ├── prisma/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── app.ts
│       └── server.ts
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── config/
│       ├── services/
│       ├── types/
│       ├── App.tsx
│       └── main.tsx
└── package.json
```

## Configuración

### Backend

1. Copiar `backend/.env.example` como `backend/.env`.
2. Configurar `DATABASE_URL` con PostgreSQL.
3. Ejecutar:

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

El API se ejecuta en `http://localhost:3000/api`.

### Frontend

1. Copiar `frontend/.env.example` como `frontend/.env` si se desea cambiar la URL del API.
2. Ejecutar:

```bash
cd frontend
npm install
npm run dev
```

La aplicación se ejecuta normalmente en `http://localhost:5173`.

## Endpoints

- `GET /api/health`
- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Autenticación JWT (etapa 1)

La aplicación incluye registro, inicio de sesión, perfil autenticado, cierre de sesión y protección de las rutas de tareas.

### Aplicar la nueva tabla de usuarios

En `backend/.env`, defina un `JWT_SECRET` de al menos 32 caracteres y luego ejecute:

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name add_users
npm run dev
```

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

### Endpoints de autenticación

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (requiere `Authorization: Bearer <token>`)

Las rutas `/api/tasks` también requieren un token válido. En esta etapa las tareas continúan siendo compartidas entre usuarios; aún no se relacionan con una cuenta específica.
