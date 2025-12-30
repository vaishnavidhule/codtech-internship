const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/collab_editor");


mongoose.connection.once("open", () => {
  console.log("MongoDB connected");
});

const DocumentSchema = new mongoose.Schema({
  content: String,
});

const Document = mongoose.model("Document", DocumentSchema);


const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let documentText = "";

io.on("connection", (socket) => {
  console.log("User connected");

  socket.emit("document", documentText);

  socket.on("edit", (text) => {
    documentText = text;
    socket.broadcast.emit("document", documentText);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});

