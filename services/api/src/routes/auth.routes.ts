import { Router, type Response } from "express";
import type {
  ApiErrorDTO,
  LoginRequestDTO,
  LoginResponseDTO,
  SessionResponseDTO
} from "@entre-mares/shared";
import { ENV } from "../config/env.js";
import { createSessionToken, verifySessionToken } from "../services/auth.service.js";
import { hasConfiguredUsers, verifyUserCredentials } from "../store/users.store.js";

export const authRouter = Router();

authRouter.get("/session", (req, res: Response<SessionResponseDTO>) => {
  const token = req.cookies?.[ENV.cookieName] as string | undefined;
  const user = verifySessionToken(token);

  res.status(200).json({
    authenticated: Boolean(user),
    user
  });
});

authRouter.post(
  "/login",
  (req, res: Response<LoginResponseDTO | ApiErrorDTO>) => {
    if (!hasConfiguredUsers()) {
      res.status(503).json({
        error:
          "El servicio aún no tiene credenciales configuradas. Define ADMIN_USER y ADMIN_PASSWORD en services/api/.env.",
        code: "AUTH_NOT_CONFIGURED"
      });
      return;
    }

    const body = req.body as Partial<LoginRequestDTO> | undefined;
    const username = typeof body?.username === "string" ? body.username : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!username.trim() || !password) {
      res.status(400).json({
        error: "Ingresa tu usuario y contraseña para continuar.",
        code: "MISSING_CREDENTIALS"
      });
      return;
    }

    const user = verifyUserCredentials(username, password);
    if (!user) {
      res.status(401).json({
        error: "Usuario o contraseña incorrectos. Verifica tus datos e inténtalo de nuevo.",
        code: "INVALID_CREDENTIALS"
      });
      return;
    }

    const token = createSessionToken(user);
    res.cookie(ENV.cookieName, token, {
      httpOnly: true,
      sameSite: "strict",
      secure: ENV.isProduction,
      maxAge: ENV.sessionTtlMs,
      path: "/"
    });

    res.status(200).json({
      authenticated: true,
      user
    });
  }
);

authRouter.post("/logout", (_req, res) => {
  res.clearCookie(ENV.cookieName, {
    httpOnly: true,
    sameSite: "strict",
    secure: ENV.isProduction,
    path: "/"
  });

  res.status(200).json({ authenticated: false });
});
