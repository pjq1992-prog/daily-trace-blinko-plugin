/**
 * Plugin configuration helpers.
 *
 * The API base URL is stored in Blinko's plugin config store when available
 * (`window.Blinko.api.config.getPluginConfig / setPluginConfig`), with a
 * localStorage fallback so the plugin still works when the config API is
 * unavailable.
 */

export const PLUGIN_NAME = "daily-trace-entry";
export const CONFIG_KEY = "apiBase";
export const STORAGE_KEY = "daily-trace-entry:apiBase";
export const DEFAULT_API_BASE = "http://192.168.3.165:8787";

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface BlinkoConfigLike {
  getPluginConfig?: {
    query?: (params: { pluginName: string }) => Promise<unknown>;
  };
  setPluginConfig?: {
    mutate?: (params: { pluginName: string; key: string; value: unknown }) => Promise<unknown>;
  };
}

export interface ConfigDeps {
  storage?: StorageLike | null;
  config?: BlinkoConfigLike | null;
}

export interface SaveConfigResult {
  value: string;
  persistedToBlinko: boolean;
  persistedToLocal: boolean;
}

let cachedBase: string | null = null;

/**
 * Trim whitespace and strip every trailing slash from an API base URL.
 * Empty / non-string values fall back to `fallback`.
 */
export function normalizeBaseUrl(raw: unknown, fallback: string = DEFAULT_API_BASE): string {
  if (typeof raw !== "string") return fallback;
  let value = raw.trim();
  if (!value) return fallback;
  value = value.replace(/\/+$/g, "");
  return value || fallback;
}

/**
 * Returns true when the value is an absolute http(s) URL usable as an API base.
 */
export function isValidBaseUrl(raw: unknown): boolean {
  if (typeof raw !== "string") return false;
  const value = normalizeBaseUrl(raw, "");
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && !!parsed.hostname;
  } catch {
    return false;
  }
}

export function getCachedBaseUrl(): string {
  return cachedBase ?? DEFAULT_API_BASE;
}

export function resetConfigCacheForTests(): void {
  cachedBase = null;
}

function resolveDeps(deps: ConfigDeps = {}): ConfigDeps {
  if (deps.storage !== undefined || deps.config !== undefined) {
    return deps;
  }
  if (typeof window === "undefined") {
    return { storage: null, config: null };
  }
  let storage: StorageLike | null = null;
  try {
    storage = window.localStorage ?? null;
  } catch {
    storage = null;
  }
  let config: BlinkoConfigLike | null = null;
  try {
    config = (window as any).Blinko?.api?.config ?? null;
  } catch {
    config = null;
  }
  return { storage, config };
}

/**
 * Load the effective API base URL:
 * 1. Blinko plugin config store (`apiBase` key)
 * 2. localStorage fallback
 * 3. DEFAULT_API_BASE
 */
export async function loadApiBase(deps: ConfigDeps = {}): Promise<string> {
  const { storage, config } = resolveDeps(deps);
  let stored: unknown;
  let fromBlinko = false;

  try {
    const result = await config?.getPluginConfig?.query?.({ pluginName: PLUGIN_NAME });
    if (result && typeof result === "object" && "apiBase" in (result as Record<string, unknown>)) {
      const value = (result as Record<string, unknown>).apiBase;
      if (typeof value === "string" && value.trim()) {
        stored = value;
        fromBlinko = true;
      }
    }
  } catch {
    // Blinko config API unavailable or failed: fall through to localStorage.
  }

  if (!fromBlinko) {
    try {
      const local = storage?.getItem?.(STORAGE_KEY);
      if (typeof local === "string" && local.trim()) {
        stored = local;
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode): fall through to default.
    }
  }

  const normalized = normalizeBaseUrl(stored ?? DEFAULT_API_BASE);
  cachedBase = normalized;

  if (fromBlinko) {
    try {
      storage?.setItem?.(STORAGE_KEY, normalized);
    } catch {
      // Best-effort mirror only.
    }
  }

  return normalized;
}

/**
 * Save the API base URL to both Blinko plugin config (when available) and
 * localStorage. Never throws when one or both backends fail.
 */
export async function saveApiBase(raw: unknown, deps: ConfigDeps = {}): Promise<SaveConfigResult> {
  const { storage, config } = resolveDeps(deps);
  const value = normalizeBaseUrl(raw, DEFAULT_API_BASE);

  let persistedToLocal = false;
  try {
    if (storage && typeof storage.setItem === "function") {
      storage.setItem(STORAGE_KEY, value);
      persistedToLocal = true;
    }
  } catch {
    persistedToLocal = false;
  }

  let persistedToBlinko = false;
  try {
    const mutate = config?.setPluginConfig?.mutate;
    if (typeof mutate === "function") {
      await mutate({ pluginName: PLUGIN_NAME, key: CONFIG_KEY, value });
      persistedToBlinko = true;
    }
  } catch {
    persistedToBlinko = false;
  }

  cachedBase = value;
  return { value, persistedToBlinko, persistedToLocal };
}
