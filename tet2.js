const net = require('net');

console.log('1. sync start');

setTimeout(() => console.log('2. timer'), 0);

// Nothing is listening on port 3456
const client = net.connect({ port: 3456, host: '127.0.0.1' });

client.on('error', (err) => {
  // This error callback is often handled via the pending callbacks phase
  console.log('3. connection error:', err.code); // ECONNREFUSED
});

setImmediate(() => console.log('4. setImmediate'));

console.log('5. sync end');