import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { ENV } from "./config/env.js";
import { authRouter } from "./routes/auth.routes.js";
import { clientsRouter } from "./routes/clients.routes.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: process.env.VERCEL && !process.env.CLIENT_ORIGIN ? true : ENV.clientOrigin,
    credentials: true
  })
);
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "entre-mares-api"
  });
});

app.use("/api/auth", authRouter);
app.use("/api/clients", clientsRouter);

app.use((_req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada.",
    code: "NOT_FOUND"
  });
});

export default app;
