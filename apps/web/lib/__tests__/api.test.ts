import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiFetch, getApiUrl } from "../api";

describe("api helper", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    vi.resetAllMocks();
    process.env = originalEnv;
  });

  it("uses NEXT_PUBLIC_API_URL when set", () => {
    process.env.NEXT_PUBLIC_API_URL = "https://api.example.com";
    expect(getApiUrl()).toBe("https://api.example.com");
  });

  it("falls back to localhost when NEXT_PUBLIC_API_URL is missing", () => {
    delete process.env.NEXT_PUBLIC_API_URL;
    expect(getApiUrl()).toBe("http://localhost:3001");
  });

  it("throws a friendly error when non-JSON error body is returned", async () => {
    (fetch as unknown as { mockResolvedValue: (v: unknown) => void }).mockResolvedValue({
      ok: false,
      status: 500,
      headers: {
        get: () => "text/plain",
      },
      text: () => Promise.resolve("Internal error"),
    });

    await expect(apiFetch("/test")).rejects.toThrow("Internal error");
  });

  it("throws generic error when invalid JSON is returned", async () => {
    (fetch as unknown as { mockResolvedValue: (v: unknown) => void }).mockResolvedValue({
      ok: true,
      status: 200,
      headers: {
        get: () => "application/json",
      },
      text: () => Promise.resolve("not-json"),
    });

    await expect(apiFetch("/test")).rejects.toThrow(
      "Received invalid JSON from API response.",
    );
  });

  it("handles 204 responses as undefined", async () => {
    (fetch as unknown as { mockResolvedValue: (v: unknown) => void }).mockResolvedValue({
      ok: true,
      status: 204,
      headers: {
        get: () => null,
      },
      text: () => Promise.resolve(""),
    });

    const result = await apiFetch("/no-content");
    expect(result).toBeUndefined();
  });
});

