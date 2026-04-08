/**
 * Professional Backend Server for College Management System
 * Serves the built application with proper error handling and logging
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import compression from 'compression';
import helmet from 'helmet';
import { fileURLToPath } from 'url';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8081;
const HOST = process.env.HOST || '0.0.0.0';
const NODE_ENV = process.env.NODE_ENV || 'production';

// Logging setup
const log = (message, type = 'info') => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${type.toUpperCase()}] ${message}`);
};

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https:"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "https:"],
      fontSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Performance middleware
app.use(compression());

// Static file serving with caching
app.use(express.static(path.join(__dirname, 'dist'), {
  maxAge: '1d',
  etag: false,
}));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV,
  });
});

// API info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'College Management System',
    version: '1.0.0',
    environment: NODE_ENV,
    nodeVersion: process.version,
  });
});

// SPA fallback - handle all other routes
app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    res.status(404).json({
      error: 'Application not built. Run: npm run build',
      hint: 'Make sure to build the project before running in production',
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  log(`Error: ${err.message}`, 'error');
  res.status(500).json({
    error: 'Internal server error',
    message: NODE_ENV === 'development' ? err.message : 'Server error',
  });
});

// Start server
const server = app.listen(PORT, HOST, () => {
  log(`Server started successfully`);
  log(`Environment: ${NODE_ENV}`);
  log(`Host: ${HOST}`);
  log(`Port: ${PORT}`);
  log(`Local URL: http://localhost:${PORT}`);
  log(`Network URL: http://${getLocalIP()}:${PORT}`);
  log('Health check: /health');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  log('SIGTERM signal received: closing HTTP server', 'warn');
  server.close(() => {
    log('HTTP server closed', 'info');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  log('SIGINT signal received: closing HTTP server', 'warn');
  server.close(() => {
    log('HTTP server closed', 'info');
    process.exit(0);
  });
});

// Utility function to get local IP
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  log(`Uncaught Exception: ${err.message}`, 'error');
  log(err.stack, 'error');
  process.exit(1);
});

log('Server initialization complete', 'info');
