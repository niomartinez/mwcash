const { spawn } = require('child_process');
const path = require('path');

console.log('Starting local HTTP server...');
console.log('Server will be available at: http://localhost:8080');
console.log('Press Ctrl+C to stop the server');

const server = spawn('npx', ['http-server', 'puppeteer-clone', '-p', '8080', '-c-1'], {
  stdio: 'inherit',
  cwd: __dirname
});

server.on('error', (err) => {
  console.error('Failed to start server:', err);
});

server.on('close', (code) => {
  console.log(`Server stopped with code ${code}`);
});

process.on('SIGINT', () => {
  console.log('\nStopping server...');
  server.kill();
  process.exit(0);
});