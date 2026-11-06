// Import the http module
const http = require('http');

// Define the callback function
const requestListener = (req, res) => {
    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to the Home Page!');
      } 
      else if (req.url === '/users' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([{ id: 1, name: 'John Doe' }]));
      } 
      else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('About Us Page');
      } 
      // 2. Handle 404 Not Found for any other route
      else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Page Not Found');
      }
};

// Server initialization
const server = http.createServer(requestListener);

// Listen on port 8080
server.listen(8080);