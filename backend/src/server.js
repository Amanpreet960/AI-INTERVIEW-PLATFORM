import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

import parseRoutes from './routes/parseRoutes.js';
import interviewRoutes from './routes/interviewRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// CORS Middleware
app.use(
  cors({
    origin: [CLIENT_URL, 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Body Parser Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  const hasKey = Boolean(
    process.env.ANTHROPIC_API_KEY &&
    process.env.ANTHROPIC_API_KEY !== 'your_anthropic_api_key_here' &&
    process.env.ANTHROPIC_API_KEY.trim().length > 0
  );

  res.status(200).json({
    status: 'online',
    timestamp: new Date().toISOString(),
    aiEngine: hasKey ? 'Anthropic Claude' : 'Simulation Mode (Key not configured)',
    model: process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-20241022',
    hasApiKey: hasKey
  });
});

// API Routes
app.use('/api/parse-resume', parseRoutes);
app.use('/api/interview', interviewRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'An internal server error occurred.'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`🚀 AI Resume Interviewer API Server Running`);
  console.log(`📡 Port: http://localhost:${PORT}`);
  console.log(`🔑 Claude API Key: ${process.env.ANTHROPIC_API_KEY ? 'Configured' : 'Missing (Using Simulation Mode)'}`);
  console.log(`=========================================`);
});

export default app;
