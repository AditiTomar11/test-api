const express = require('express');
const router = express.Router();
const taskService = require('../services/taskService');
const { validateCreateTask, validateUpdateTask } = require('../utils/validators');

router.get('/stats', (req, res) => {
  const stats = taskService.getStats();
  res.json(stats);
});

router.get('/', (req, res) => {
  const { status, page, limit } = req.query;

  let tasks = taskService.getAll();

  // Apply status filter first
  if (status) {
    tasks = tasks.filter(t => t.status === status);
  }

  // Apply pagination on filtered result
  if (page !== undefined || limit !== undefined) {
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;

    const start = (pageNum - 1) * limitNum;
    tasks = tasks.slice(start, start + limitNum);
  }

  res.json(tasks);
});

router.get('/:id', (req, res) => {
  const task = taskService.getAll().find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  res.json(task);
});

router.post('/', (req, res) => {
  const error = validateCreateTask(req.body);
  if (error) return res.status(400).json({ error });

  const task = taskService.create(req.body);
  res.status(201).json(task);
});

router.put('/:id', (req, res) => {
  const error = validateUpdateTask(req.body);
  if (error) return res.status(400).json({ error });

  const task = taskService.update(req.params.id, req.body);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  res.json(task);
});

router.delete('/:id', (req, res) => {
  const deleted = taskService.remove(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Task not found' });

  res.status(204).send();
});

router.patch('/:id/complete', (req, res) => {
  const task = taskService.completeTask(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  res.json(task);
});

router.patch('/:id/assign', (req, res) => {
  const { assignee } = req.body;

  if (!assignee || assignee.trim() === '') {
    return res.status(400).json({ error: 'Assignee name is required' });
  }

  const task = taskService.assignTask(req.params.id, assignee);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json(task);
});

module.exports = router;