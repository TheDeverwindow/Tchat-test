zconst express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Sert les fichiers du dossier "public" (index.html, style.css, script.js)
app.use(express.static(path.join(__dirname, 'public')));

// Garde les 80 derniers messages en mémoire pour les nouveaux visiteurs
let messageHistory = [];

io.on('connection', (socket) => {
  // Envoie l'historique au visiteur qui vient d'arriver
  socket.emit('load_history', messageHistory);

  // Quand un visiteur écrit un message
  socket.on('new_message', (data) => {
    const cleanMessage = {
      pseudo: String(data.pseudo || 'Anonyme').slice(0, 15),
      text: String(data.text || '').slice(0, 120),
      color: data.color || '#70a1ff'
    };

    if (!cleanMessage.text.trim()) return;

    messageHistory.push(cleanMessage);
    if (messageHistory.length > 80) {
      messageHistory.shift();
    }

    // Diffuse le message à TOUS les visiteurs connectés sur le site
    io.emit('broadcast_message', cleanMessage);
  });
});

// Render attribue automatiquement le port via process.env.PORT
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Serveur démarré sur le port ' + PORT);
});
