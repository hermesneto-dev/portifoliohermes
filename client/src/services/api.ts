const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").trim().replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Faz uma requisição JSON para uma API configurada em VITE_API_BASE_URL.
 * O projeto não possui backend próprio; esta função só deve ser chamada após
 * configurar um endpoint real.
 */
export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!API_BASE_URL) {
    throw new ApiError("Configure VITE_API_BASE_URL antes de fazer chamadas à API.");
  }

  const normalizedPath = path.trim().replace(/^\/+/, "");
  if (!normalizedPath || /^https?:\/\//i.test(path.trim())) {
    throw new ApiError("Informe um caminho relativo válido para a API.");
  }

  const headers = new Headers(init.headers);
  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}/${normalizedPath}`, { ...init, headers });
  if (!response.ok) {
    throw new ApiError(`A API respondeu com erro HTTP ${response.status}.`, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!/\bjson\b/i.test(contentType)) {
    throw new ApiError("A resposta da API não está no formato JSON.", response.status);
  }

  try {
    return await response.json() as T;
  } catch {
    throw new ApiError("Não foi possível interpretar o JSON retornado pela API.", response.status);
  }
}
