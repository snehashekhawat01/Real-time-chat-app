// server.js
const io = require("socket.io")(8000, {
  cors: {
    origin: "*", // allow all for testing
  },
});

const users = {};

io.on("connection", (socket) => {
  console.log("New socket connected:", socket.id);

  socket.on("new-user-joined", (name) => {
    console.log("new user", name);
    users[socket.id] = name;
    socket.broadcast.emit("user-joined", name);
  });

  socket.on("send", (message) => {
    socket.broadcast.emit("receive", {
      message: message,
      name: users[socket.id],
    });
  });

  socket.on("disconnect", () => {
    const user = users[socket.id];
    if (user) {
      socket.broadcast.emit("user-left", user);
      delete users[socket.id];
    }
  });
});
