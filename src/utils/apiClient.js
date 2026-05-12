// src/utils/apiClient.js
// Reads VITE_API_MODE from .env
// "mock" → simulates network delay and returns mock data
// "live"  → real fetch to VITE_API_BASE_URL
//
// SECURITY: Never put secret API keys in VITE_* variables.
// In live mode, route requests through your own backend proxy
// which injects the Authorization header server-side.

const API_MODE = import.meta.env.VITE_API_MODE ?? "mock";
const API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? "https://api.nexuscale.ai/v2";

/**
 * Simulate a network call with configurable delay.
 * @param {object} mockData - The data to return
 * @param {number} delayMs  - Simulated latency
 */
async function mockCall(mockData, delayMs = 800) {
  await new Promise((res) => setTimeout(res, delayMs));
  return { ok: true, data: mockData };
}

/**
 * Make a real API call.
 * In production, `path` should hit YOUR backend proxy, not Nexuscale directly.
 * The proxy adds `Authorization: Bearer NEXUSCALE_API_KEY` server-side.
 */
async function liveCall(path, method = "GET", body = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${API_BASE}${path}`, opts);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? "Request failed");
  }
  return { ok: true, data: await res.json() };
}

/**
 * Main entry point.
 * @param {string}  path      - API path e.g. "/auth/google"
 * @param {string}  method    - HTTP method
 * @param {object}  body      - Request body (for POST/PUT)
 * @param {object}  mockData  - Data returned in mock mode
 */
export async function callEndpoint({
  path,
  method = "POST",
  body = null,
  mockData,
}) {
  if (API_MODE === "mock") {
    return mockCall(mockData);
  }
  return liveCall(path, method, body);
}

export const isMockMode = API_MODE === "mock";
