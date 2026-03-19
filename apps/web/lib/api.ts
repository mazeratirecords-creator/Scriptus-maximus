export function getApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(
    `${getApiUrl()}/api${path.startsWith("/") ? path : `/${path}`}`,
    {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    // Try to extract a meaningful error message from JSON/text.
    const contentType = response.headers.get("content-type") ?? "";
    let bodyText = "";
    try {
      bodyText = await response.text();
    } catch {
      // ignore read errors
    }

    let message = "";
    if (contentType.includes("application/json") && bodyText) {
      try {
        const parsed = JSON.parse(bodyText) as unknown;
        if (typeof parsed === "object" && parsed && "message" in parsed) {
          const v = (parsed as { message?: unknown }).message;
          if (typeof v === "string") message = v;
          else if (Array.isArray(v)) message = v.map(String).join("\n");
        }
        if (!message && typeof parsed === "object" && parsed && "error" in parsed) {
          const v = (parsed as { error?: unknown }).error;
          if (typeof v === "string") message = v;
        }
      } catch {
        // fall through to raw text
      }
    }

    if (!message && bodyText) message = bodyText.slice(0, 1000);
    if (!message) message = `API request failed (${response.status}).`;
    throw new Error(message);
  }

  // Handle empty or non-JSON responses safely.
  if (response.status === 204 || response.status === 205) {
    // No content
    return undefined as T;
  }

  const contentType = response.headers.get("content-type") ?? "";

  // Prefer JSON when explicitly indicated.
  if (contentType.includes("application/json")) {
    const text = await response.text();
    if (!text) {
      // Empty body but JSON content-type – treat as "no data".
      return undefined as T;
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      // Fall through to a generic error so we don't crash the page
      throw new Error("Received invalid JSON from API response.");
    }
  }

  // Fallback: try to read as text without breaking rendering.
  const fallbackText = await response.text().catch(() => "");
  return (fallbackText as unknown) as T;
}
