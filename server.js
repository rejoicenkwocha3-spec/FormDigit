// Entry point for Hostinger Node.js hosting (and any plain Node host).
// Starts the Next.js production server on the port Hostinger assigns.
const { createServer } = require('http');
const next = require('next');
const port = parseInt(process.env.PORT || '3000', 10);
const app = next({ dev: false, hostname: '0.0.0.0', port });
const handle = app.getRequestHandler();
app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, '0.0.0.0', () => console.log(`FormDigit listening on ${port}`));
});
