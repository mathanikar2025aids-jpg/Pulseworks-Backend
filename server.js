// IMPORTANT: this must be the first import so .env is loaded before anything else.
import "dotenv/config";

import http from "http";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";

import routesApp from "./app.js";
import connectDB from "./config/db.js";
import logger from "./config/logger.js";
import { configureCloudinary } from "./config/cloudinary.js";
import { setIO } from "./utils/socketStore.js";
import { setupSockets } from "./sockets/socketHandler.js";

// Stop early with a clear message if a required setting is missing
for (const name of ["MONGO_URI", "JWT_SECRET"]) {
  if (!process.env[name]) {
    console.error(`Missing ${name} in .env. Copy .env.example to .env and fill it in.`);
    process.exit(1);
  }
}


const allowedOrigins = [
  "https://pulseworks-frontend-vcpc.vercel.app",
  process.env.CLIENT_URL?.replace(/\/$/, ""),
  process.env.SOCKET_CORS_ORIGIN?.replace(/\/$/, ""),
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
].filter(Boolean);

const corsOptions = {
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  credentials: true,
};


const app = express();
app.use(cors(corsOptions));
app.use(routesApp);

const server = http.createServer(app);

// ---------- Socket.IO ----------
const io = new Server(server, {
  cors: corsOptions,
});
setIO(io);
setupSockets(io);

// ---------- Start ----------
const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  configureCloudinary();
  server.listen(PORT, () => logger.info(`Server running on port ${PORT} (${process.env.NODE_ENV || "development"})`));
};

start();

export default app;