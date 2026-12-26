import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { ENV } from "./config/env.js";
import { authRouter } from "./routes/auth.routes.js";
import { clientsRouter } from "./routes/clients.routes.js";
import { hasConfiguredUsers } from "./store/users.store.js";

const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin: ENV.clientOrigin,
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

app.listen(ENV.port, () => {
  console.log(`[entre-mares-api] Escuchando en http://localhost:${ENV.port}`);
  if (!hasConfiguredUsers()) {
    console.warn(
      "[entre-mares-api] AVISO: No hay usuarios configurados. Copia services/api/.env.example a services/api/.env y define ADMIN_USER y ADMIN_PASSWORD."
    );
  }
});
