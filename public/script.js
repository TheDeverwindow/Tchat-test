const socket = io();

const wall = document.getElementById('background-wall');
const form = document.getElementById('chat-form');
const pseudoInput = document.getElementById('pseudo-input');
const messageInput = document.getElementById('message-input');
const statusText = document.getElementById('status-text');

const colors = ['#ff6b81', '#70a1ff', '#7bed9f', '#eccc68', '#a29bfe', '#ff7f50', '#1e90ff'];
const myColor = colors[Math.floor(Math.random() * colors.length)];

function addMessageToWall(pseudo, text, color) {
  const msgEl = document.createElement('div');
  msgEl.className = 'wall-message';
  msgEl.style.color = color;

  const authorSpan = document.createElement('span');
  authorSpan.className = 'author';
  authorSpan.textContent = pseudo;

  const textNode = document.createTextNode(text);

  msgEl.appendChild(authorSpan);
  msgEl.appendChild(textNode);
  wall.appendChild(msgEl);

  wall.scrollTop = wall.scrollHeight;
}

// Statut de connexion
socket.on('connect', () => {
  statusText.textContent = 'En direct';
});

socket.on('disconnect', () => {
  statusText.textContent = 'Reconnexion...';
});

// Réception de l'historique à l'arrivée sur le site
socket.on('load_history', (history) => {
  wall.innerHTML = '';
  history.forEach(msg => {
    addMessageToWall(msg.pseudo, msg.text, msg.color);
  });
});

// Réception d'un nouveau message écrit par n'importe quel visiteur
socket.on('broadcast_message', (msg) => {
  addMessageToWall(msg.pseudo, msg.text, msg.color);
});

// Envoi de ton message au serveur
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const pseudo = pseudoInput.value.trim() || 'Anonyme';
  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit('new_message', {
    pseudo: pseudo,
    text: text,
    color: myColor
  });

  messageInput.value = '';
  messageInput.focus();
});
