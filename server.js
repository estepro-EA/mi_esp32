const express = require('express');
const { WebSocketServer } = require('ws');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Servir el panel de control
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Servidor online en puerto ${PORT}`);
});

const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
    console.log('📱 Nuevo dispositivo conectado');

    ws.on('message', (data) => {
        const message = data.toString();
        console.log(`📩 Mensaje: ${message}`);

        // Reenviar a todos (iPad, PC, etc.)
        wss.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(message);
            }
        });
    });
});