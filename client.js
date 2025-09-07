const socket = io("http://localhost:8000");

const form = document.getElementById("send-container");
const messageInput = document.getElementById("MessageInp");
const messageContainer = document.querySelector(".container");
var audio = new Audio('ting.mp3')

const append = (message, position) => {
  const messageElement = document.createElement("div");
  messageElement.innerText = message;
  messageElement.classList.add("message");
  messageElement.classList.add(position);
    messageContainer.append(messageElement);
    if (position == 'left') {
        audio.play();
    }
    
};

// Ask for your name
const name = prompt("Enter your name to join: ");
socket.emit("new-user-joined", name);

// When another user joins
socket.on("user-joined", (newUser) => {
  append(`${newUser} joined the chat`, "right");
});

// When a message is received
socket.on("receive", (data) => {
  append(`${data.name}: ${data.message}`, "left");
});

// When a user leaves
socket.on("user-left", (user) => {
  append(`${user} left the chat`, "right");
});

// Sending messages
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = messageInput.value;
  append(`You: ${message}`, "right");
  socket.emit("send", message);
  messageInput.value = "";
});
