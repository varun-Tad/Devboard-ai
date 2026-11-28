import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import { requestLogger } from "./middleware/logger.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import { notFound } from "./middleware/notFound.middleware.js";

const app = express();

// Remove unnecessary framework identification
app.disable("x-powered-by");

// Request logging
app.use(requestLogger);

// Security middleware
app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Request parsing
app.use(express.json({ limit: "100kb" }));

// Routes
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "DevBoard API is running",
  });
});

app.get("/api/info", (req, res) => {
  res.status(200).json({
    name: "DevBoard AI",
    version: "1.0.0",
    description: "AI-powered project management platform",
  });
});

// Unknown routes
app.use(notFound);

// Centralized error handling
app.use(errorHandler);

export default app;
