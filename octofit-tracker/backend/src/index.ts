import express from 'express';
import db from './config/database.js';

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'OctoFit Tracker API is running' });
});

// Start server
app.listen(port, () => {
  console.log(`OctoFit Tracker API server running on http://localhost:${port}`);
});

export default app;
