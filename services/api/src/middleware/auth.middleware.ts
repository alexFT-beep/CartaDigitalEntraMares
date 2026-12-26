import type { NextFunction, Request, Response } from "express";
import type { ApiErrorDTO, AuthUserPublic } from "@entre-mares/shared";
import { ENV } from "../config/env.js";
import { verifySessionToken } from "../services/auth.service.js";

export interface AuthenticatedRequest extends Request {
  authUser?: AuthUserPublic;
}

export function requireAuth(
  req: AuthenticatedRequest,
  res: Response<ApiErrorDTO>,
  next: NextFunction
): void {
  const token = req.cookies?.[ENV.cookieName] as string | undefined;
  const user = verifySessionToken(token);

  if (!user) {
    res.status(401).json({
      error: "Inicia sesión para consultar el registro de clientes.",
      code: "UNAUTHORIZED"
    });
    return;
  }

  req.authUser = user;
  next();
}
