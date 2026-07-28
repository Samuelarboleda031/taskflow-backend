# TaskFlow — API Backend

API REST que provee persistencia y lógica de negocio para la aplicación **TaskFlow**. Construida con Node.js, Express y SQLite nativo (`node:sqlite`).

## 🚀 Producción

| Recurso | URL |
|---------|-----|
| API en Railway | https://taskflow-backend-production-bda5.up.railway.app/tasks |
| Repositorio | https://github.com/Samuelarboleda031/taskflow-backend |

## 📋 Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/tasks` | Obtener todas las tareas |
| `GET` | `/tasks/:id` | Obtener una tarea por ID |
| `POST` | `/tasks` | Crear una nueva tarea |
| `PATCH` | `/tasks/:id` | Actualizar el estado de una tarea |
| `DELETE` | `/tasks/:id` | Eliminar una tarea |

## 🛠️ Stack

- **Runtime:** Node.js v22.5.0+
- **Framework:** Express
- **Base de datos:** SQLite (módulo nativo `node:sqlite`)
- **Despliegue:** Railway

## ⚙️ Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=5000
```

## 💻 Instalación y Uso Local

```bash
# Instalar dependencias
npm install

# Modo desarrollo (con recarga automática)
npm run dev

# Modo producción
npm start
```

El servidor corre por defecto en `http://localhost:5000`.

## 📦 Contratos de la API

### Crear tarea — `POST /tasks`

**Body:**
```json
{
  "title": "Mi tarea",
  "description": "Descripción opcional",
  "priority": "Alta"
}
```

**Respuesta exitosa (201):**
```json
{
  "id": "uuid-generado",
  "title": "Mi tarea",
  "description": "Descripción opcional",
  "priority": "Alta",
  "status": "pending",
  "created_at": "2026-07-28 20:00:00"
}
```

### Actualizar estado — `PATCH /tasks/:id`

**Body:**
```json
{
  "status": "completed"
}
```

Valores permitidos: `"pending"` | `"completed"`
