// ws-server.js — simple simulated mining pool
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 9000 });

wss.on('connection', (ws) => {
  console.log('Client connected');

  // send fake jobs periodically
  const jobInterval = setInterval(() => {
    ws.send(JSON.stringify({ type: 'job', jobId: Date.now(), difficulty: 1 }));
  }, 5000);

  ws.on('message', (msg) => {
    try {
      const data = JSON.parse(msg.toString());
      if (data.type === 'result') {
        console.log('Share received:', data);
        ws.send(JSON.stringify({ type: 'accepted', jobId: data.jobId }));
      }
    } catch (e) {}
  });

  ws.on('close', () => {
    clearInterval(jobInterval);
    console.log('Client disconnected');
  });
});

console.log('WS pool server listening on ws://localhost:9000');
