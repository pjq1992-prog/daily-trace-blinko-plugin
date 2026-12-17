/** @jsxImportSource preact */
/// <reference types="systemjs" />

import { render } from "preact/compat";
import type { BasePlugin } from "blinko";
import plugin from "../plugin.json";
import en from "./locales/en.json";
import zh from "./locales/zh.json";
import { App } from "./app";
import { Setting } from "./setting";
import { extractNoteQuery, noteDate, type NoteLike } from "./core/note";
import { installFloatingEntry } from "./core/floating";

interface OpenPanelOptions {
  initialQuery?: string;
  initialDay?: string;
  initialLimit?: string;
  initialMode?: "search" | "daily";
  autoSearch?: boolean;
}

const PLUGIN_ID = "daily-trace-entry";

const TOOLBAR_ICON =
  "<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/><path d='M11 8v3l2 1'/></svg>";

function getBlinko(): any {
  try {
    return (window as any).Blinko;
  } catch {
    return undefined;
  }
}

/**
 * Main plugin entry point registered with SystemJS.
 * Mirrors the official blinko-plugin-template structure.
 */
System.register([], (exports) => ({
  execute: () => {
    exports(
      "default",
      class Plugin implements BasePlugin {
        withSettingPanel = true;
        private removeFloatingEntry?: () => void;

        constructor() {
          Object.assign(this, plugin);
        }

        renderSettingPanel = () => {
          const container = document.createElement("div");
          render(<Setting />, container);
          return container;
        };

        async init() {
          this.initI18n();

          try {
            const blinko = getBlinko();
            blinko?.addToolBarIcon?.({
              name: `${PLUGIN_ID}-search`,
              icon: TOOLBAR_ICON,
              placement: "top",
              tooltip: "每日留痕：搜索记录 / 查看日报",
              maxWidth: 480,
              onClick: () => this.openPanel(),
            });
          } catch (err) {
            console.warn("[daily-trace-entry] failed to register toolbar icon", err);
          }

          try {
            const blinko = getBlinko();
            blinko?.addRightClickMenu?.({
              name: `${PLUGIN_ID}-search-note`,
              label: "在每日留痕中搜索",
              icon: "tabler:search",
              onClick: (note: NoteLike) => {
                const query = extractNoteQuery(note);
                this.openPanel({
                  initialQuery: query,
                  autoSearch: !!query.trim(),
                });
              },
            });
          } catch (err) {
            console.warn("[daily-trace-entry] failed to register search menu", err);
          }

          try {
            const blinko = getBlinko();
            blinko?.addRightClickMenu?.({
              name: `${PLUGIN_ID}-daily-note`,
              label: "查看当日日报",
              icon: "tabler:calendar",
              onClick: (note: NoteLike) => {
                const day = noteDate(note);
                this.openPanel({
                  initialMode: "daily",
                  initialDay: day,
                  autoSearch: true,
                });
              },
            });
          } catch (err) {
            console.warn("[daily-trace-entry] failed to register daily menu", err);
          }

          try {
            this.removeFloatingEntry?.();
            this.removeFloatingEntry = installFloatingEntry(document, () =>
              this.openPanel()
            );
          } catch (err) {
            console.warn("[daily-trace-entry] failed to mount floating entry", err);
          }
        }

        private initI18n() {
          try {
            const blinko = getBlinko();
            blinko?.i18n?.addResourceBundle?.("en", "translation", en);
            blinko?.i18n?.addResourceBundle?.("zh", "translation", zh);
          } catch (err) {
            console.warn("[daily-trace-entry] i18n init failed", err);
          }
        }

        private openPanel(options: OpenPanelOptions = {}) {
          const appProps = {
            initialQuery: options.initialQuery,
            initialDay: options.initialDay,
            initialLimit: options.initialLimit,
            initialMode: options.initialMode,
            autoSearch: options.autoSearch,
          };
          const title = options.initialMode === "daily" ? "每日留痕 · 日报" : "每日留痕";

          try {
            const blinko = getBlinko();
            if (typeof blinko?.showDialog === "function") {
              blinko.showDialog({
                title,
                size: "lg",
                content: () => {
                  const container = document.createElement("div");
                  container.setAttribute("data-plugin", PLUGIN_ID);
                  render(<App {...appProps} />, container);
                  return container;
                },
              });
              return;
            }
          } catch (err) {
            console.warn("[daily-trace-entry] showDialog failed, using fallback overlay", err);
          }

          this.openFallbackOverlay(title, appProps);
        }

        private openFallbackOverlay(
          title: string,
          appProps: OpenPanelOptions
        ) {
          const overlay = document.createElement("div");
          overlay.className = "dt-overlay";
          overlay.setAttribute("data-plugin", PLUGIN_ID);

          const card = document.createElement("div");
          card.className = "dt-overlay-card";
          overlay.appendChild(card);

          const close = () => {
            render(null, card);
            overlay.remove();
            document.removeEventListener("keydown", onKeyDown);
          };
          const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") close();
          };

          overlay.addEventListener("click", (event) => {
            if (event.target === overlay) close();
          });
          document.addEventListener("keydown", onKeyDown);

          card.setAttribute("aria-label", title);
          render(<App {...appProps} onClose={close} />, card);
          document.body.appendChild(overlay);
        }

        destroy() {
          try {
            this.removeFloatingEntry?.();
          } catch (err) {
            console.warn("[daily-trace-entry] failed to remove floating entry", err);
          }
          this.removeFloatingEntry = undefined;
          console.log("[daily-trace-entry] plugin destroyed");
        }
      }
    );
  },
}));
