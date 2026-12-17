import { beforeEach, describe, expect, test } from "bun:test";
import {
  CONFIG_KEY,
  DEFAULT_API_BASE,
  FILE_TOKEN_CONFIG_KEY,
  FILE_TOKEN_STORAGE_KEY,
  PLUGIN_NAME,
  STORAGE_KEY,
  getCachedFileToken,
  isValidBaseUrl,
  loadApiBase,
  loadFileToken,
  normalizeBaseUrl,
  normalizeFileToken,
  resetConfigCacheForTests,
  saveApiBase,
  saveFileToken,
  type BlinkoConfigLike,
  type StorageLike,
} from "../src/core/config";

function memoryStorage(initial: Record<string, string> = {}): StorageLike & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (key) => (data.has(key) ? data.get(key)! : null),
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

beforeEach(() => {
  resetConfigCacheForTests();
});

describe("API base config load", () => {
  test("prefers Blinko plugin config and normalizes trailing slash", async () => {
    const storage = memoryStorage({ [STORAGE_KEY]: "http://local:1111" });
    const config: BlinkoConfigLike = {
      getPluginConfig: {
        query: async ({ pluginName }) => {
          expect(pluginName).toBe(PLUGIN_NAME);
          return { [CONFIG_KEY]: " http://blinko-config:8787/// " };
        },
      },
    };
    expect(await loadApiBase({ storage, config })).toBe("http://blinko-config:8787");
    expect(storage.data.get(STORAGE_KEY)).toBe("http://blinko-config:8787");
  });

  test("falls back to localStorage when Blinko config is missing or fails", async () => {
    const storage = memoryStorage({ [STORAGE_KEY]: "http://192.168.3.170:8787/" });
    const noConfig = await loadApiBase({ storage, config: null });
    expect(noConfig).toBe("http://192.168.3.170:8787");

    const failingConfig: BlinkoConfigLike = {
      getPluginConfig: {
        query: async () => {
          throw new Error("network down");
        },
      },
    };
    expect(await loadApiBase({ storage, config: failingConfig })).toBe("http://192.168.3.170:8787");
  });

  test("uses localStorage when Blinko config returns no apiBase", async () => {
    const storage = memoryStorage({ [STORAGE_KEY]: "http://local-only:8787" });
    const config: BlinkoConfigLike = {
      getPluginConfig: { query: async () => ({}) },
    };
    expect(await loadApiBase({ storage, config })).toBe("http://local-only:8787");
  });

  test("falls back to default when nothing is stored", async () => {
    expect(await loadApiBase({ storage: memoryStorage(), config: null })).toBe(DEFAULT_API_BASE);
    expect(await loadApiBase({ storage: null, config: null })).toBe(DEFAULT_API_BASE);
  });

  test("ignores broken storage getItem", async () => {
    const storage: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(await loadApiBase({ storage, config: null })).toBe(DEFAULT_API_BASE);
  });
});

describe("API base config save", () => {
  test("saves to both Blinko config and localStorage with normalized value", async () => {
    const storage = memoryStorage();
    const calls: any[] = [];
    const config: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async (params) => {
          calls.push(params);
        },
      },
    };
    const result = await saveApiBase("http://new-host:9999/", { storage, config });
    expect(result).toEqual({
      value: "http://new-host:9999",
      persistedToBlinko: true,
      persistedToLocal: true,
    });
    expect(calls).toEqual([{ pluginName: PLUGIN_NAME, key: CONFIG_KEY, value: "http://new-host:9999" }]);
    expect(storage.data.get(STORAGE_KEY)).toBe("http://new-host:9999");
  });

  test("still saves locally when Blinko config mutate throws", async () => {
    const storage = memoryStorage();
    const config: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async () => {
          throw new Error("forbidden");
        },
      },
    };
    const result = await saveApiBase("http://host:8787", { storage, config });
    expect(result.persistedToBlinko).toBe(false);
    expect(result.persistedToLocal).toBe(true);
    expect(storage.data.get(STORAGE_KEY)).toBe("http://host:8787");
  });

  test("still saves to Blinko when localStorage fails", async () => {
    const storage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota exceeded");
      },
    };
    let received = "";
    const config: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async (params) => {
          received = String(params.value);
        },
      },
    };
    const result = await saveApiBase("http://host:8787/", { storage, config });
    expect(result.persistedToBlinko).toBe(true);
    expect(result.persistedToLocal).toBe(false);
    expect(received).toBe("http://host:8787");
  });

  test("empty input resets to default", async () => {
    const storage = memoryStorage();
    const result = await saveApiBase("   ", { storage, config: null });
    expect(result.value).toBe(DEFAULT_API_BASE);
    expect(storage.data.get(STORAGE_KEY)).toBe(DEFAULT_API_BASE);
  });
});

describe("URL validation and normalization", () => {
  test("normalizeBaseUrl handles edge cases", () => {
    expect(normalizeBaseUrl("http://a:1/")).toBe("http://a:1");
    expect(normalizeBaseUrl("http://a:1/path/")).toBe("http://a:1/path");
    expect(normalizeBaseUrl(123)).toBe(DEFAULT_API_BASE);
    expect(normalizeBaseUrl("", "fallback")).toBe("fallback");
  });

  test("isValidBaseUrl accepts http/https URLs only", () => {
    expect(isValidBaseUrl("http://192.168.3.165:8787")).toBe(true);
    expect(isValidBaseUrl("https://example.com/api/")).toBe(true);
    expect(isValidBaseUrl("ftp://example.com")).toBe(false);
    expect(isValidBaseUrl("192.168.3.165:8787")).toBe(false);
    expect(isValidBaseUrl("javascript:alert(1)")).toBe(false);
    expect(isValidBaseUrl("")).toBe(false);
    expect(isValidBaseUrl(null)).toBe(false);
  });
});

describe("file token config load and save", () => {
  test("constants match contract", () => {
    expect(FILE_TOKEN_CONFIG_KEY).toBe("fileToken");
    expect(FILE_TOKEN_STORAGE_KEY).toBe("daily-trace-entry:fileToken");
  });

  test("prefers Blinko fileToken and mirrors to localStorage", async () => {
    const storage = memoryStorage({ [FILE_TOKEN_STORAGE_KEY]: "local-token" });
    const config: BlinkoConfigLike = {
      getPluginConfig: {
        query: async ({ pluginName }) => {
          expect(pluginName).toBe(PLUGIN_NAME);
          return { fileToken: "  blinko-token  " };
        },
      },
    };
    expect(await loadFileToken({ storage, config })).toBe("blinko-token");
    expect(storage.data.get(FILE_TOKEN_STORAGE_KEY)).toBe("blinko-token");
    expect(getCachedFileToken()).toBe("blinko-token");
  });

  test("explicit empty Blinko token clears local mirror", async () => {
    const storage = memoryStorage({ [FILE_TOKEN_STORAGE_KEY]: "stale-token" });
    const config: BlinkoConfigLike = {
      getPluginConfig: { query: async () => ({ fileToken: "" }) },
    };
    expect(await loadFileToken({ storage, config })).toBe("");
    expect(storage.data.get(FILE_TOKEN_STORAGE_KEY)).toBe("");
  });

  test("falls back to localStorage and then empty string", async () => {
    const storage = memoryStorage({ [FILE_TOKEN_STORAGE_KEY]: " local-only " });
    expect(await loadFileToken({ storage, config: null })).toBe("local-only");
    expect(await loadFileToken({ storage: memoryStorage(), config: null })).toBe("");
    expect(await loadFileToken({ storage: null, config: null })).toBe("");
    const failing: BlinkoConfigLike = {
      getPluginConfig: {
        query: async () => {
          throw new Error("down");
        },
      },
    };
    expect(await loadFileToken({ storage, config: failing })).toBe("local-only");
    const missingKey: BlinkoConfigLike = {
      getPluginConfig: { query: async () => ({ apiBase: "http://x" }) },
    };
    expect(await loadFileToken({ storage, config: missingKey })).toBe("local-only");
  });

  test("ignores broken storage", async () => {
    const storage: StorageLike = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(await loadFileToken({ storage, config: null })).toBe("");
  });

  test("saves to both Blinko config and localStorage and can clear", async () => {
    const storage = memoryStorage();
    const calls: any[] = [];
    const config: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async (params) => {
          calls.push(params);
        },
      },
    };
    const result = await saveFileToken("  tok-123  ", { storage, config });
    expect(result).toEqual({
      value: "tok-123",
      persistedToBlinko: true,
      persistedToLocal: true,
    });
    expect(calls).toEqual([
      { pluginName: PLUGIN_NAME, key: FILE_TOKEN_CONFIG_KEY, value: "tok-123" },
    ]);
    expect(storage.data.get(FILE_TOKEN_STORAGE_KEY)).toBe("tok-123");
    expect(getCachedFileToken()).toBe("tok-123");

    const cleared = await saveFileToken("", { storage, config });
    expect(cleared.value).toBe("");
    expect(storage.data.get(FILE_TOKEN_STORAGE_KEY)).toBe("");
    expect(calls[1]).toEqual({ pluginName: PLUGIN_NAME, key: FILE_TOKEN_CONFIG_KEY, value: "" });
  });

  test("continues when one backend fails", async () => {
    const storage = memoryStorage();
    const failingConfig: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async () => {
          throw new Error("forbidden");
        },
      },
    };
    const r1 = await saveFileToken("tok", { storage, config: failingConfig });
    expect(r1.persistedToBlinko).toBe(false);
    expect(r1.persistedToLocal).toBe(true);

    const brokenStorage: StorageLike = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    let received: unknown;
    const config: BlinkoConfigLike = {
      setPluginConfig: {
        mutate: async (params) => {
          received = params.value;
        },
      },
    };
    const r2 = await saveFileToken(" tok2 ", { storage: brokenStorage, config });
    expect(r2.persistedToBlinko).toBe(true);
    expect(r2.persistedToLocal).toBe(false);
    expect(received).toBe("tok2");
  });

  test("normalizeFileToken trims and coerces non-strings", () => {
    expect(normalizeFileToken(" a ")).toBe("a");
    expect(normalizeFileToken(123)).toBe("");
    expect(normalizeFileToken(null)).toBe("");
  });
});
