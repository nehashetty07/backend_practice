import express from 'express';
import cors from 'cors';

import authRoutes from './modules/auth/auth.routes.js';
import taskRoutes from './modules/task/task.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Mount module routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Quick test route
app.get('/', (req, res) => {
  res.json({ message: 'Mini Task API is running' });
});

export default app;
