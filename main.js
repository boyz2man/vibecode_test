const messages = document.getElementById('messages');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

sendButton.addEventListener('click', () => {
  const message = messageInput.value;
  if (message) {
    const newMessage = document.createElement('li');
    newMessage.textContent = message;
    messages.appendChild(newMessage);
    messageInput.value = '';
  }
});