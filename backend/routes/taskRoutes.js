const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const db = require('../config/db');

// CREATE TASK
router.post('/tasks', authMiddleware, (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  db.query(
    'INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)',
    [title, description || '', userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.status(201).json({ message: 'Task created' });
    }
  );
});

// GET ALL TASKS (FOR LOGGED IN USER)
router.get('/tasks', authMiddleware, (req, res) => {
  const userId = req.user.id;

  db.query(
    'SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC',
    [userId],
    (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(results);
    }
  );
});

// UPDATE TASK
router.put('/tasks/:id', authMiddleware, (req, res) => {
  const { title, description, status } = req.body;
  const userId = req.user.id;
  const taskId = req.params.id;

  db.query(
    'UPDATE tasks SET title=?, description=?, status=? WHERE id=? AND user_id=?',
    [title, description, status, taskId, userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Task not found' });
      }
      res.json({ message: 'Task updated' });
    }
  );
});

// DELETE TASK
router.delete('/tasks/:id', authMiddleware, (req, res) => {
  const userId = req.user.id;
  const taskId = req.params.id;

  db.query(
    'DELETE FROM tasks WHERE id=? AND user_id=?',
    [taskId, userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Task not found' });
      }
      res.json({ message: 'Task deleted' });
    }
  );
});

module.exports = router;
