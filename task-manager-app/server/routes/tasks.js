const express = require('express');
const router = express.Router();
const { readTasks, writeTasks } = require('../db');
const { orderByUrgency } = require('../utils/priorityQueue');

// Generates a simple unique id (timestamp + random suffix)
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// GET /api/tasks - list all tasks, optional ?status= filter
router.get('/', (req, res) => {
  const tasks = readTasks();
  const { status } = req.query;

  const filtered = status ? tasks.filter((t) => t.status === status) : tasks;
  res.json(filtered);
});

// GET /api/tasks/next - most urgent pending task(s), ordered via priority queue
router.get('/next', (req, res) => {
  const tasks = readTasks();
  const pending = tasks.filter((t) => t.status !== 'done');
  const ordered = orderByUrgency(pending);
  res.json(ordered);
});

// GET /api/tasks/:id
router.get('/:id', (req, res) => {
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

// POST /api/tasks - create a new task
router.post('/', (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const tasks = readTasks();
  const newTask = {
    id: generateId(),
    title: title.trim(),
    description: description ? description.trim() : '',
    status: 'todo',
    priority: Number(priority) || 2,
    dueDate: dueDate || new Date().toISOString().slice(0, 10),
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id - update a task (title, description, status, priority, dueDate)
router.put('/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate'];
  const updates = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  tasks[index] = { ...tasks[index], ...updates };
  writeTasks(tasks);
  res.json(tasks[index]);
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);
  res.json(deleted);
});

module.exports = router;
