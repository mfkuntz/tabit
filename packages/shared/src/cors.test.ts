import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { resolveCorsOrigins } from "./cors.js";

beforeEach(() => {
  for (const key of [
    "CORS_ORIGIN",
    "NEXT_PUBLIC_PWA_URL",
    "BETTER_AUTH_TRUSTED_ORIGINS",
    "NEXT_PUBLIC_ADMIN_URL",
  ]) {
    vi.stubEnv(key, "");
  }
});
afterEach(() => vi.unstubAllEnvs());

test("allows only configured origins", () => {
  vi.stubEnv("CORS_ORIGIN", "https://app.example.com");
  vi.stubEnv("NEXT_PUBLIC_PWA_URL", "https://app.example.com");
  vi.stubEnv("NEXT_PUBLIC_ADMIN_URL", "https://admin.example.com");
  expect(resolveCorsOrigins()).toEqual([
    "https://app.example.com",
    "https://admin.example.com",
  ]);
});

test("falls back to the local PWA when nothing is configured", () => {
  expect(resolveCorsOrigins()).toEqual(["http://localhost:3003"]);
});
