'use strict';

const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

app.disable('x-powered-by');

// Block access to server internals and test files
app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    reqPath === '/server.js' ||
    reqPath === '/package.json' ||
    reqPath === '/package-lock.json' ||
    reqPath.endsWith('.test.mjs') ||
    reqPath.endsWith('.test.js') ||
    reqPath.startsWith('/node_modules')
  ) {
    return res.status(404).sendFile(path.join(ROOT, '404.html'));
  }
  next();
});

app.use(
  express.static(ROOT, {
    extensions: ['html'],
    etag: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.webmanifest')) {
        res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
      }
      // Keep dev preview fresh (no stale CSS/JS caching during iteration)
      if (filePath.endsWith('.html') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

app.use((req, res) => {
  res.status(404).sendFile(path.join(ROOT, '404.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Static NFC card server running at http://${HOST}:${PORT}`);
});
