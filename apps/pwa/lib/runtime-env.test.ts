import { afterEach, expect, test, vi } from "vitest";

async function load() {
  vi.resetModules();
  return (await import("./runtime-env")).runtimeEnv;
}

afterEach(() => {
  globalThis.__TAB_ENV__ = undefined;
  vi.unstubAllEnvs();
});

test("runtime value wins over the build-time value", async () => {
  vi.stubEnv("VITE_API_URL", "https://build.example");
  const runtimeEnv = await load();
  globalThis.__TAB_ENV__ = { VITE_API_URL: "https://runtime.example" };
  expect(runtimeEnv("VITE_API_URL")).toBe("https://runtime.example");
});

test("missing or empty runtime value falls back to the build-time value", async () => {
  vi.stubEnv("VITE_API_URL", "https://build.example");
  const runtimeEnv = await load();
  expect(runtimeEnv("VITE_API_URL")).toBe("https://build.example");
  globalThis.__TAB_ENV__ = { VITE_API_URL: "" };
  expect(runtimeEnv("VITE_API_URL")).toBe("https://build.example");
});
