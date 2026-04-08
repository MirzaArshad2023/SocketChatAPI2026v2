const express = require("express");
const app = express();
const http = require("http");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

io.on("connection", (socket) => {
  console.log("a user connected");

  io.emit("user connected", "a user connected");

  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
});
io.on("disconnect", (socket) => {
  io.emit("user disconnected", "a user disconnected");
});

const port = 3000;

server.listen(port, () => {
  console.log("listening on " + port);
});
