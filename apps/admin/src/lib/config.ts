/** Set by /config.js, which the Docker image generates at startup. Public values only. */
declare global {
  var __TAB_ENV__:
    | Partial<Record<"VITE_API_URL" | "NEXT_PUBLIC_PWA_URL", string>>
    | undefined;
}

const runtimeEnv = globalThis.__TAB_ENV__;

function trimSlash(url: string): string {
  return url.replace(/\/$/, "");
}

/** API origin (oRPC + Better Auth). Empty in dev → same-origin via the Vite proxy. */
export const apiBaseUrl = trimSlash(
  runtimeEnv?.VITE_API_URL || (import.meta.env.VITE_API_URL ?? ""),
);

/** Empty when not configured. */
export const pwaUrl = trimSlash(
  runtimeEnv?.NEXT_PUBLIC_PWA_URL || (import.meta.env.NEXT_PUBLIC_PWA_URL ?? ""),
);
