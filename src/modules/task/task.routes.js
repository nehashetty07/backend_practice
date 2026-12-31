import express from 'express';
import { protect } from '../../middlewares/auth.middleware.js';
import {
  createTask,
  getMyTasks,
  updateTask,
  deleteTask,
} from './task.controller.js';

const router = express.Router();

router.use(protect);

router.post('/', createTask);
router.get('/', getMyTasks);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;