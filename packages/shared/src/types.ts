export type SortField = "cumpleanos" | "nombres" | "telefono" | "sellos";

export type SortMode = "abc" | "asc" | "desc";

export interface ClientRecord {
  id: string;
  cumpleanos: string;
  nombres: string;
  telefono: string;
  sellos: number;
}

export interface ClientUpsertDTO {
  cumpleanos: string;
  nombres: string;
  telefono: string;
  sellos: number;
}

export interface AuthUserPublic {
  id: string;
  username: string;
  displayName: string;
  role: "admin" | "staff";
}

export interface LoginRequestDTO {
  username: string;
  password: string;
}

export interface LoginResponseDTO {
  authenticated: boolean;
  user: AuthUserPublic;
}

export interface SessionResponseDTO {
  authenticated: boolean;
  user: AuthUserPublic | null;
}

export interface ClientsQueryDTO {
  sortField: SortField;
  sortMode: SortMode;
}

export interface ClientsListResponseDTO {
  records: ClientRecord[];
  total: number;
  sortField: SortField;
  sortMode: SortMode;
  syncedAt: string;
}

export interface ClientMutationResponseDTO {
  record: ClientRecord;
  total: number;
  syncedAt: string;
}

export interface ClientDeleteResponseDTO {
  deletedId: string;
  total: number;
  syncedAt: string;
}

export interface ApiErrorDTO {
  error: string;
  code: string;
}
