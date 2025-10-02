const socket = io('http://localhost:3000');

const form = document.getElementById('send-container');
const messageInput = document.getElementById('messageInp');
const messageContainer = document.querySelector('.container');

const name = prompt("Enter your name to join");
socket.emit('new-user-joined', name);

const append = (message, type) => {
    const messageElement = document.createElement('div');
    messageElement.innerText = message;
    messageElement.classList.add('message', type);
    messageContainer.append(messageElement);
    messageContainer.scrollTop = messageContainer.scrollHeight;
};

// Send message
form.addEventListener('submit', e => {
    e.preventDefault();
    const message = messageInput.value.trim();
    if (!message) return;
    append(`You: ${message}`, 'right');
    socket.emit('send', message);
    messageInput.value = '';
});

// Notifications and messages
socket.on('user-joined', message => append(message, 'system'));
socket.on('receive', data => append(`${data.name}: ${data.message}`, 'left'));
socket.on('user-left', message => append(message, 'system'));
