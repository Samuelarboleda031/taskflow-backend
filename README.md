# TaskFlow // API Backend

Esta es la API REST que proporciona persistencia y lógica de negocio para la aplicación **TaskFlow**. Está construida con Node.js, Express y la base de datos integrada `node:sqlite`.

## Características

- Servidor web HTTP con **Express**.
- Habilitación de intercambio de recursos de origen cruzado (**CORS**) para permitir que el Frontend de Vercel consuma esta API.
- Motor de base de datos **SQLite** embebido e inicializado automáticamente sin dependencias externas complicadas.
- Validaciones completas para títulos y prioridades de las tareas.

## Instalación y Uso Local

1. Asegúrate de tener Node.js v22.5.0 o superior instalado.
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta el servidor en modo desarrollo (recarga automática ante cambios):
   ```bash
   npm run dev
   ```
4. Ejecuta el servidor en modo producción:
   ```bash
   npm start
   ```

El servidor escuchará por defecto en el puerto `5000` (`http://localhost:5000`).

## Variables de Entorno

Puedes crear un archivo `.env` en la raíz de esta carpeta `backend/` para configurar los siguientes parámetros:

```env
PORT=5000
```
