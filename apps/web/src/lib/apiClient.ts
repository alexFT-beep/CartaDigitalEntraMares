import type {
  ApiErrorDTO,
  ClientDeleteResponseDTO,
  ClientMutationResponseDTO,
  ClientsListResponseDTO,
  ClientUpsertDTO,
  LoginRequestDTO,
  LoginResponseDTO,
  SessionResponseDTO,
  SortField,
  SortMode
} from "@entre-mares/shared";

const API_BASE = "/api";

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as Partial<ApiErrorDTO>;
    if (typeof data.error === "string" && data.error.trim().length > 0) {
      return data.error;
    }
  } catch {
    // Si el cuerpo no es JSON, usa el mensaje genérico de estado
  }
  return `Error de comunicación (${response.status}). Inténtalo nuevamente.`;
}

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function fetchSession(): Promise<SessionResponseDTO> {
  const response = await fetch(`${API_BASE}/auth/session`, {
    method: "GET",
    credentials: "include",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as SessionResponseDTO;
}

export async function loginRequest(payload: LoginRequestDTO): Promise<LoginResponseDTO> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as LoginResponseDTO;
}

export async function logoutRequest(): Promise<void> {
  const response = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    credentials: "include"
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }
}

export async function fetchClientsList(
  sortField: SortField,
  sortMode: SortMode
): Promise<ClientsListResponseDTO> {
  const params = new URLSearchParams({ sortField, sortMode });
  const response = await fetch(`${API_BASE}/clients?${params.toString()}`, {
    method: "GET",
    credentials: "include",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ClientsListResponseDTO;
}

export async function createClientRequest(
  payload: ClientUpsertDTO
): Promise<ClientMutationResponseDTO> {
  const response = await fetch(`${API_BASE}/clients`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ClientMutationResponseDTO;
}

export async function updateClientRequest(
  id: string,
  payload: ClientUpsertDTO
): Promise<ClientMutationResponseDTO> {
  const response = await fetch(`${API_BASE}/clients/${encodeURIComponent(id)}`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ClientMutationResponseDTO;
}

export async function deleteClientRequest(id: string): Promise<ClientDeleteResponseDTO> {
  const response = await fetch(`${API_BASE}/clients/${encodeURIComponent(id)}`, {
    method: "DELETE",
    credentials: "include"
  });

  if (!response.ok) {
    throw new ApiRequestError(await parseErrorMessage(response), response.status);
  }

  return (await response.json()) as ClientDeleteResponseDTO;
}
