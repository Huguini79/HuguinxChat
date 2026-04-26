const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const { join } = require('node:path');
const path = require('path');

const app = express();
const server = createServer(app);
const io = new Server(server);

const port = 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
    res.sendFile(__dirname, "index.html")
});

io.on('connection', (socket) => {
    console.log(`Cliente conectado: ${socket.id}`);
});

server.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});