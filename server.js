import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { DatabaseSync } from 'node:sqlite';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Configurar base de datos SQLite en un directorio persistente
const DATA_DIR = path.resolve('./data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
const DB_PATH = path.join(DATA_DIR, 'database.sqlite');
const db = new DatabaseSync(DB_PATH);

// Inicializar tabla si no existe
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT NOT NULL CHECK(priority IN ('Baja', 'Media', 'Alta')),
    status TEXT NOT NULL CHECK(status IN ('pending', 'completed')) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

// Middlewares
app.use(cors());
app.use(express.json());

// Endpoints REST

// 1. Obtener todas las tareas
app.get('/tasks', (req, res) => {
  try {
    const selectAll = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC');
    const tasks = selectAll.all();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Fallo al obtener las tareas de la base de datos' });
  }
});

// 2. Obtener una tarea por ID
app.get('/tasks/:id', (req, res) => {
  const { id } = req.params;
  try {
    const getTask = db.prepare('SELECT * FROM tasks WHERE id = ?');
    const task = getTask.get(id);
    if (!task) {
      return res.status(404).json({ error: `No se encontró la tarea con ID: ${id}` });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// 3. Crear una nueva tarea
app.post('/tasks', (req, res) => {
  const { title, description, priority } = req.body;

  // Validaciones
  if (title === undefined || title === null) {
    return res.status(400).json({ error: 'El campo "title" es obligatorio' });
  }

  const cleanTitle = String(title).trim();
  if (cleanTitle.length < 3) {
    return res.status(400).json({ error: 'El título debe tener al menos 3 caracteres' });
  }

  if (priority === undefined || priority === null) {
    return res.status(400).json({ error: 'El campo "priority" es obligatorio' });
  }

  const validPriorities = ['Baja', 'Media', 'Alta'];
  if (!validPriorities.includes(priority)) {
    return res.status(400).json({ error: 'El campo "priority" debe ser uno de: Baja, Media, Alta' });
  }

  const cleanDescription = description ? String(description).trim() : '';

  try {
    const id = crypto.randomUUID();
    const insert = db.prepare(`
      INSERT INTO tasks (id, title, description, priority, status)
      VALUES (?, ?, ?, ?, 'pending')
    `);
    
    insert.run(id, cleanTitle, cleanDescription, priority);

    const getTask = db.prepare('SELECT * FROM tasks WHERE id = ?');
    const task = getTask.get(id);

    res.status(201).json(task);
  } catch (error) {
    console.error('Error al insertar la tarea:', error);
    res.status(500).json({ error: 'Fallo al guardar la tarea en la base de datos' });
  }
});

// 4. Actualizar el estado de una tarea
app.patch('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (status === undefined || status === null) {
    return res.status(400).json({ error: 'El campo "status" es obligatorio para actualizar' });
  }

  const validStatuses = ['pending', 'completed'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'El campo "status" debe ser "pending" o "completed"' });
  }

  try {
    const getTask = db.prepare('SELECT * FROM tasks WHERE id = ?');
    const task = getTask.get(id);
    if (!task) {
      return res.status(404).json({ error: `No se encontró la tarea con ID: ${id}` });
    }

    const update = db.prepare('UPDATE tasks SET status = ? WHERE id = ?');
    update.run(status, id);

    const updatedTask = getTask.get(id);
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Fallo al actualizar la tarea' });
  }
});

// 5. Eliminar una tarea
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;

  try {
    const getTask = db.prepare('SELECT id FROM tasks WHERE id = ?');
    const task = getTask.get(id);
    if (!task) {
      return res.status(404).json({ error: `No se encontró la tarea con ID: ${id}` });
    }

    const remove = db.prepare('DELETE FROM tasks WHERE id = ?');
    remove.run(id);

    res.status(200).json({ message: 'Tarea eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Fallo al eliminar la tarea' });
  }
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor de la API corriendo en http://localhost:${PORT}`);
});
