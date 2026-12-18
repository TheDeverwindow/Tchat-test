const wall = document.getElementById('background-wall');
const form = document.getElementById('chat-form');
const pseudoInput = document.getElementById('pseudo-input');
const messageInput = document.getElementById('message-input');
const clearBtn = document.getElementById('clear-btn');

const colors = ['#ff6b81', '#70a1ff', '#7bed9f', '#eccc68', '#a29bfe', '#ff7f50', '#1e90ff'];
const STORAGE_KEY = 'wall_chat_messages';

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

// Affiche un message sur le fond du site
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

// Charge les messages sauvegardés au chargement de la page
function loadSavedMessages() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  saved.forEach(item => {
    addMessageToWall(item.pseudo, item.text, item.color);
  });
}

// Sauvegarde un nouveau message
function saveMessage(pseudo, text, color) {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  saved.push({ pseudo, text, color });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

// Quand on valide le formulaire
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const pseudo = pseudoInput.value.trim() || 'Anonyme';
  const text = messageInput.value.trim();
  if (!text) return;

  const color = getRandomColor();

  addMessageToWall(pseudo, text, color);
  saveMessage(pseudo, text, color);

  messageInput.value = '';
  messageInput.focus();
});

// Bouton pour vider le mur
clearBtn.addEventListener('click', () => {
  localStorage.removeItem(STORAGE_KEY);
  wall.innerHTML = '';
});

// Initialisation
loadSavedMessages();
