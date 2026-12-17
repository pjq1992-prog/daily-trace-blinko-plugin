import { useEffect, useState } from "preact/hooks";
import type { JSXInternal } from "preact/src/jsx";
import {
  DEFAULT_API_BASE,
  getCachedBaseUrl,
  getCachedFileToken,
  isValidBaseUrl,
  loadApiBase,
  loadFileToken,
  normalizeBaseUrl,
  normalizeFileToken,
  saveApiBase,
  saveFileToken,
} from "./core/config";
import { resetFloatingPosition } from "./core/floating";
import { PLUGIN_CSS } from "./styles";

function toast(type: "success" | "error", message: string): void {
  try {
    const blinko = (window as any).Blinko;
    blinko?.toast?.[type]?.(message);
  } catch {
    // Toast is optional in fallback environments.
  }
}

export function Setting(): JSXInternal.Element {
  const [value, setValue] = useState(getCachedBaseUrl());
  const [fileToken, setFileToken] = useState(getCachedFileToken());
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([loadApiBase(), loadFileToken()]).then(([loadedBase, loadedToken]) => {
      if (!active) return;
      setValue(loadedBase);
      setFileToken(loadedToken);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    const candidate = value.trim() === "" ? DEFAULT_API_BASE : value;
    if (!isValidBaseUrl(candidate)) {
      const text = "请输入合法的 API 地址（以 http:// 或 https:// 开头）。";
      setMessage({ type: "err", text });
      toast("error", text);
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      const [baseResult, tokenResult] = await Promise.all([
        saveApiBase(candidate),
        saveFileToken(fileToken),
      ]);
      setValue(baseResult.value);
      setFileToken(tokenResult.value);
      const basePersisted = baseResult.persistedToBlinko || baseResult.persistedToLocal;
      const tokenPersisted = tokenResult.persistedToBlinko || tokenResult.persistedToLocal;
      if (!basePersisted && !tokenPersisted) {
        const text = "保存失败：Blinko 设置与 localStorage 均不可用。";
        setMessage({ type: "err", text });
        toast("error", text);
      } else {
        const tokenSuffix = tokenResult.value ? "，文件访问 Token 已保存" : "，文件访问 Token 留空（不携带 token）";
        const text = `已保存 API 地址：${baseResult.value}${tokenSuffix}`;
        setMessage({ type: "ok", text });
        toast("success", text);
        try {
          (window as any).Blinko?.closeDialog?.();
        } catch {
          // Ignore close errors.
        }
      }
    } catch (err) {
      const text = `保存失败：${err instanceof Error ? err.message : String(err)}`;
      setMessage({ type: "err", text });
      toast("error", text);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setValue(DEFAULT_API_BASE);
    setMessage(null);
  };

  const handleResetFloating = () => {
    try {
      resetFloatingPosition();
      const text = "已恢复悬浮按钮默认位置";
      setMessage({ type: "ok", text });
      toast("success", text);
    } catch (err) {
      const text = `恢复默认位置失败：${err instanceof Error ? err.message : String(err)}`;
      setMessage({ type: "err", text });
      toast("error", text);
    }
  };

  return (
    <div class="dt-root dt-setting" data-plugin="daily-trace-entry">
      <style>{PLUGIN_CSS}</style>
      <div class="dt-setting-row">
        <label class="dt-setting-label" for="dt-api-base">
          每日留痕 API 地址
        </label>
        <input
          id="dt-api-base"
          class="dt-input"
          type="text"
          value={value}
          placeholder={DEFAULT_API_BASE}
          onInput={(e) => setValue(e.currentTarget.value)}
        />
        <div class="dt-setting-help">
          默认值：{DEFAULT_API_BASE}。末尾斜杠会自动去除。保存时会优先写入 Blinko
          插件配置，同时镜像到浏览器 localStorage 作为回退。
        </div>
        <div class="dt-setting-help">
          当前填写值：<code>{normalizeBaseUrl(value)}</code>
        </div>
      </div>

      <div class="dt-setting-row">
        <label class="dt-setting-label" for="dt-file-token">
          文件访问 Token（可选）
        </label>
        <input
          id="dt-file-token"
          class="dt-input"
          type="password"
          value={fileToken}
          placeholder="留空则不带 token（后端未设置 FILE_ACCESS_TOKEN 时留空）"
          autocomplete="off"
          onInput={(e) => setFileToken(e.currentTarget.value)}
        />
        <div class="dt-setting-help">
          当每日留痕后端设置了 FILE_ACCESS_TOKEN 时填写同一 token，插件会在附件与图片 URL
          后附带 <code>?token=…</code> 访问文件；留空则不带 token。
        </div>
        <div class="dt-setting-help">
          当前填写值：{normalizeFileToken(fileToken) ? "已填写（保存后生效）" : "未填写"}
        </div>
      </div>

      {message && (
        <div
          class={`dt-setting-msg ${message.type === "ok" ? "dt-setting-msg-ok" : "dt-setting-msg-err"}`}
          role={message.type === "err" ? "alert" : "status"}
        >
          {message.text}
        </div>
      )}

      <div class="dt-setting-actions">
        <button
          type="button"
          class="dt-btn dt-btn-primary"
          disabled={saving}
          onClick={handleSave}
        >
          {saving ? "保存中…" : "保存设置"}
        </button>
        <button type="button" class="dt-btn" disabled={saving} onClick={handleReset}>
          恢复默认
        </button>
        <button type="button" class="dt-btn" disabled={saving} onClick={handleResetFloating}>
          恢复悬浮按钮默认位置
        </button>
      </div>
    </div>
  );
}
