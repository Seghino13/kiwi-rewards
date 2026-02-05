import type { ApiError } from "./types";

export class HttpError extends Error {
  code: string;
  status: number;

  constructor(params: { code: string; message: string; status: number }) {
    super(params.message);
    this.code = params.code;
    this.status = params.status;
  }
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function httpJson<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const data = (await parseJsonSafe(res)) as unknown;

  if (!res.ok) {
    const apiErr = data as ApiError | null;
    const code = apiErr?.error?.code ?? "unexpected_error";
    const message = apiErr?.error?.message ?? `HTTP ${res.status}`;
    throw new HttpError({ code, message, status: res.status });
  }

  return data as T;
}
