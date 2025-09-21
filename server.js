const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
  console.log('New user connected');

  // join a document room
  socket.on('join-doc', (docId) => {
    socket.join(docId);
    console.log(`User joined document: ${docId}`);
  });

  // broadcast text changes to others
  socket.on('send-changes', ({ docId, data }) => {
    socket.to(docId).emit('receive-changes', data);
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
