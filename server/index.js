import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import taskRoutes from "./routes/tasks.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());

// Make io accessible to routes
app.set("io", io);

// Root route
app.get("/", (req, res) => {
  res.json({ message: "Task Manager API", status: "running" });
});

app.use("/api/tasks", taskRoutes);

io.on("connection", socket => {
  console.log("Client connected:", socket.id);
  
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
