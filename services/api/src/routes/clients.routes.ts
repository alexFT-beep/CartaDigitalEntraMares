import { Router, type Response } from "express";
import type {
  ApiErrorDTO,
  ClientDeleteResponseDTO,
  ClientMutationResponseDTO,
  ClientsListResponseDTO
} from "@entre-mares/shared";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.middleware.js";
import {
  ValidationError,
  createClient,
  deleteClient,
  editClient,
  listSortedClients,
  normalizeSortField,
  normalizeSortMode
} from "../services/clients.service.js";

export const clientsRouter = Router();

clientsRouter.use(requireAuth);

clientsRouter.get("/", (req: AuthenticatedRequest, res: Response<ClientsListResponseDTO>) => {
  const sortField = normalizeSortField(req.query.sortField);
  const sortMode = normalizeSortMode(req.query.sortMode);
  const records = listSortedClients(sortField, sortMode);

  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({
    records,
    total: records.length,
    sortField,
    sortMode,
    syncedAt: new Date().toISOString()
  });
});

clientsRouter.post(
  "/",
  (req: AuthenticatedRequest, res: Response<ClientMutationResponseDTO | ApiErrorDTO>) => {
    try {
      const { record, total } = createClient(req.body);
      res.setHeader("Cache-Control", "no-store");
      res.status(201).json({
        record,
        total,
        syncedAt: new Date().toISOString()
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({ error: error.message, code: "VALIDATION_ERROR" });
        return;
      }
      res.status(500).json({
        error: "No fue posible guardar el cliente.",
        code: "SERVER_ERROR"
      });
    }
  }
);

clientsRouter.put(
  "/:id",
  (req: AuthenticatedRequest, res: Response<ClientMutationResponseDTO | ApiErrorDTO>) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id) {
      res.status(400).json({ error: "Identificador no válido.", code: "INVALID_ID" });
      return;
    }

    try {
      const result = editClient(id, req.body);
      if (!result) {
        res.status(404).json({
          error: "El cliente que intentas editar ya no existe.",
          code: "NOT_FOUND"
        });
        return;
      }

      res.setHeader("Cache-Control", "no-store");
      res.status(200).json({
        record: result.record,
        total: result.total,
        syncedAt: new Date().toISOString()
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        res.status(400).json({ error: error.message, code: "VALIDATION_ERROR" });
        return;
      }
      res.status(500).json({
        error: "No fue posible actualizar el cliente.",
        code: "SERVER_ERROR"
      });
    }
  }
);

clientsRouter.delete(
  "/:id",
  (req: AuthenticatedRequest, res: Response<ClientDeleteResponseDTO | ApiErrorDTO>) => {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    if (!id) {
      res.status(400).json({ error: "Identificador no válido.", code: "INVALID_ID" });
      return;
    }

    const result = deleteClient(id);
    if (!result.deleted) {
      res.status(404).json({
        error: "El cliente que intentas eliminar no existe.",
        code: "NOT_FOUND"
      });
      return;
    }

    res.setHeader("Cache-Control", "no-store");
    res.status(200).json({
      deletedId: id,
      total: result.total,
      syncedAt: new Date().toISOString()
    });
  }
);
