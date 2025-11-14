import express from 'express';
import { body, validationResult } from 'express-validator';
import Todo from '../models/Todo.js';
import { authenticate } from '../middleware/auth.js';

const router :any = express.Router();

// All routes require auth
router.use(authenticate);

// Get all todos
router.get('/', async (req: any, res: any, next: any) => {
  try {
    const todos = await Todo.find({ user: req.user._id });
    res.json(todos);
  } catch (err) {
    next(err);
  }
});

// Create todo
router.post('/', [
  body('title').notEmpty(),
], async (req: any, res: any, next: any) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { title, description } = req.body;
    const todo = new Todo({ title, description, user: req.user._id });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    next(err);
  }
});

// Update todo
router.put('/:id', async (req: any, res: any, next: any) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

// Delete todo
router.delete('/:id', async (req: any, res: any, next: any) => {
  try {
    const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    next(err);
  }
});

// Toggle completed
router.patch('/:id/toggle', async (req: any, res: any, next: any) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
  } catch (err) {
    next(err);
  }
});

export default router;