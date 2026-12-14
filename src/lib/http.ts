type ApiData = { error?: string; [key: string]: unknown };

/** Sends JSON to the server and returns {ok, status, data} (never throws). */
export async function requestJson<T extends ApiData = ApiData>(method: string, url: string, body?: unknown): Promise<{ ok: boolean; status: number; data: T }> {
  try {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) });
    const data = (await res.json().catch(() => ({}))) as T;
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Network error. Please try again." } as T };
  }
}

export const postJson = <T extends ApiData = ApiData>(url: string, body?: unknown) => requestJson<T>("POST", url, body);
