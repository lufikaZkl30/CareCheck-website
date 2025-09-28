const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Biar bisa akses folder public
app.use(express.static(path.join(__dirname, "../public")));

// Socket.io untuk chat real-time
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Jalankan server di port 3000
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
