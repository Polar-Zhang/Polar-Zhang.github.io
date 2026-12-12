const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 8000;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = path.resolve(__dirname);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf'
};

function handleRequest(req, res) {
  try {
    const parsedUrl = new URL(req.url, `http://${HOST}:${PORT}`);
    const decodedPath = decodeURIComponent(parsedUrl.pathname);

    if (decodedPath === '/favicon.ico') {
      res.writeHead(204);
      res.end();
      return;
    }

    const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
    const resolvedPath = path.resolve(ROOT_DIR, relativePath);

    // 严格校验路径边界，防止目录穿越访问项目根目录以外的文件
    if (resolvedPath !== ROOT_DIR && !resolvedPath.startsWith(ROOT_DIR + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    fs.stat(resolvedPath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
        return;
      }

      const ext = path.extname(resolvedPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(resolvedPath).pipe(res);
    });
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('400 Bad Request');
  }
}

if (require.main === module) {
  const server = http.createServer(handleRequest);
  server.on('error', (err) => {
    console.error(`Server error on port ${PORT}:`, err.message);
    process.exit(1);
  });
  server.listen(PORT, HOST, () => {
    console.log(`Academic Homepage Server running at http://${HOST}:${PORT}`);
  });
}

module.exports = { handleRequest, ROOT_DIR };
