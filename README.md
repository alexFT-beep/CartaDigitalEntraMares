# ENTRE MARES · Panel Administrativo Digital

Boceto funcional del **Panel Administrativo** en la rama `feature/panel-administrativo` (reemplazando el nombre tentativo `Feature/PanelDigital.0.0.1v`), construido en **TypeScript** con **arquitectura distribuida** y **Framer Motion**.

## Arquitectura distribuida

```
packages/shared/   Contratos TypeScript compartidos (DTOs, ordenamiento, marca/footer)
services/api/      Backend Node.js + Express + TypeScript (puerto 4000)
apps/web/          Frontend React + Vite + TypeScript + Framer Motion (puerto 5173)
```

### Privacidad de los arreglos de almacenamiento

- Tanto el arreglo de usuarios (`services/api/src/store/users.store.ts`, contraseñas con `scrypt` + salt y comparación `timingSafeEqual`) como el arreglo de clientes (`services/api/src/store/clients.store.ts`, vacío `[]`) residen **exclusivamente en el servidor**.
- Ningún arreglo ni credencial se incluye en el bundle del navegador, `window`, `localStorage` ni `sessionStorage`.
- El acceso a `GET /api/clients` exige una sesión válida en cookie **`HttpOnly; SameSite=Strict`** firmada con HMAC-SHA256 (`401 Unauthorized` si no hay sesión).

## Funcionalidades incluidas

- **Login previo** con usuario y contraseña, validación y animaciones `motion`.
- **Grilla por celdas y filas** con columnas: `Cumpleaños`, `Nombres`, `Teléfono` (sin datos ficticios cargados).
- **Filtros dinámicos** en la barra superior:
  - Selector de columna: `Cumpleaños`, `Nombres`, `Teléfono`.
  - Botones de orden: **`ABC`**, **`Creciente`**, **`Decreciente`**.
- **Footer exacto** heredado de la rama `feature/carta-digital` (misma estructura, clases, iconos y enlaces oficiales).
- **Paleta y tipografía referenciales** basadas en el *Manual de Mini Identidad* (`#022E3D`, `#1264AF`, `#239FDE`, `#F3AD3D`, `#FFFFFF`, con `Syne`, `Plus Jakarta Sans` y `JetBrains Mono`).

## Ejecución local

1. Instala dependencias desde la raíz del repositorio:
   ```bash
   npm install
   ```

2. Copia la plantilla de entorno del API y define tus credenciales de acceso:
   ```bash
   cp services/api/.env.example services/api/.env
   ```
   Completa `ADMIN_USER`, `ADMIN_PASSWORD` y `SESSION_SECRET`.

3. Compila el paquete compartido y levanta ambos servicios:
   ```bash
   npm run build --workspace=@entre-mares/shared
   npm run dev
   ```

- Frontend: `http://localhost:5173`
- API privada: `http://localhost:4000`
