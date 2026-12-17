# 每日留痕入口（Blinko 插件）

`daily-trace-entry` 是一个符合 Blinko 官方插件规范的入口插件：在 Blinko 前端页面内，挂载全局悬浮入口按钮，并通过 `window.Blinko` API 注册工具栏图标与笔记右键菜单，直接检索「每日留痕」本机 API 的记录并查看每日日报。

- 插件标识：`daily-trace-entry`
- GitHub 仓库：<https://github.com/pjq1992-prog/daily-trace-blinko-plugin>
- 发布包地址：<https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.1/release.zip>
- 默认 API 地址：`http://192.168.3.165:8787`
- 构建产物：`release/index.js`（已随源码提交，可直接安装）
- 参考规范：官方模板 `blinko-space/blinko-plugin-template`、[插件开发文档](https://docs.blinko.space/zh/plugins/get-started)、[插件 API 参考](https://docs.blinko.space/zh/plugins/api-reference)、[设置面板](https://docs.blinko.space/zh/plugins/setting-panel)

## 功能

0. **全局悬浮按钮（v1.0.1 新增）**
   - 插件 `init()` 时向 `document.body` 注入固定定位按钮 `#dt-floating-entry`（文字「每日留痕」+ 内联搜索图标），固定在页面右下角（`right: 16px; bottom: calc(16px + env(safe-area-inset-bottom))`，移动端自动收窄边距，触控尺寸 ≥ 44px，`z-index: 9999`）。
   - 不依赖编辑器工具栏，登录后任意 Blinko 页面（桌面与手机浏览器）都可见；点击后优先通过 `window.Blinko.showDialog({title, size:"lg", content})` 打开展示现有搜索/日报面板，`showDialog` 不可用时退回自建浮层。
   - 按钮样式由 `<style id="dt-floating-entry-style">` 注入到 `document.head`；采用半透明深色背景 + 高对比文字与 `currentColor` 图标，浅色/深色主题下均可辨认。
   - 通过 `MutationObserver` + 1.5 秒定时兜底检查保证 SPA 路由切换/前端重渲染后按钮仍挂载且不重复；插件 `destroy()` 时移除按钮、监听器、观察器、定时器与样式。
   - 刷新 Blinko 页面后右下角出现常驻「每日留痕」悬浮按钮，点击即可搜索记录 / 查看日报；如未看到请强制刷新页面或清理浏览器缓存（旧版本 1.0.0 仅注册了编辑器工具栏图标与笔记右键菜单，非全局入口）。

1. **工具栏入口**
   - 通过 `window.Blinko.addToolBarIcon` 注册「每日留痕」图标（显示在 Blinko 笔记编辑器的工具栏中）。
   - 点击后通过 `window.Blinko.showDialog` 打开插件面板（若 `showDialog` 不可用则自动退回自建浮层）。
   - 支持关键词搜索：请求 `<apiBase>/records?q=...`，可选 `day=YYYY-MM-DD` 过滤与 `limit`（留空使用接口默认 20）。
   - 「今日日报」按钮：按本地日期生成 `YYYY-MM-DD`，请求 `<apiBase>/daily/<today>.md`。
   - 显示加载中 / 网络错误 / HTTP 错误 / 空结果提示；返回的 Markdown 文本先做 HTML 安全转义，再按白名单渲染为有限的 Markdown 标签（不生成任何链接，不直接注入未转义内容）。

2. **笔记右键菜单**
   - 「在每日留痕中搜索」：优先使用笔记 `title` 作为 `q`；无标题时取 `content` 前 30 个字符（合并空白后按 Unicode 码点截取），打开面板并自动执行搜索。
   - 「查看当日日报」：取笔记 `createdAt`（不可用时退回 `updatedAt`/今天）的本地日期，打开面板并自动请求该日日报。

3. **设置**
   - 插件启用设置面板（`withSettingPanel = true`），在 Blinko「设置 → 插件设置 → 已安装」中点击「每日留痕入口」旁的 ⚙ 打开。
   - API Base URL 可配置，默认 `http://192.168.3.165:8787`，保存时自动去除首尾空白与末尾 `/`。
   - 优先使用 Blinko 插件配置 API（`window.Blinko.api.config.getPluginConfig / setPluginConfig`，键为 `apiBase`）；不可用时自动退回 `localStorage`（键 `daily-trace-entry:apiBase`）。请求带 10 秒超时，网络/CORS 失败、HTTP 非 2xx、超时都会给出明确中文提示。

4. **插件元数据**
   - `plugin.json` 包含 `name`、`author`、`url`、`version`、`minAppVersion`、`displayName`（含中文）、`description`（含中文）、`readme`。
   - `plugin.json` 已填写真实仓库地址 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin`、版本 `1.0.1`，并包含中英文 `displayName`/`description` 与 `readme` 指向；如迁移仓库只需同步修改该 `url`。

## 目录结构

```text
blinko-plugin/
├── plugin.json            # 插件元数据（Blinko 安装时读取）
├── package.json           # 依赖与构建/测试脚本
├── vite.config.ts         # Vite 构建配置（@preact/preset-vite + vite-plugin-blinko）
├── tsconfig.json
├── src/
│   ├── index.tsx          # SystemJS 入口：注册全局悬浮按钮、工具栏图标、右键菜单、设置面板
│   ├── app.tsx            # 搜索/日报面板 UI（Preact）
│   ├── setting.tsx        # 设置面板 UI（Preact）
│   ├── styles.ts          # 内联作用域样式（随 JS 打包，不依赖外部 CSS）
│   ├── locales/           # en/zh 文案资源
│   └── core/
│       ├── api.ts         # URL 拼接、日期格式化、fetch 超时与错误归类
│       ├── config.ts      # Blinko 配置存储 + localStorage 回退
│       ├── markdown.ts    # HTML 安全转义与安全 Markdown 渲染
│       └── note.ts        # 从 Blinko 笔记提取搜索词与日期
├── tests/                 # 离线单元测试（bun test）
└── release/
    └── index.js           # 生产构建产物（已提交，可直接安装）
```

## 安装到自托管 Blinko

> 说明：Blinko 服务端安装插件的位置是服务端工作目录下的 `.blinko/plugins/<插件目录>/`，并从插件的 `index.js` 加载（SystemJS）。官方 Docker 镜像工作目录为 `/app`，通常将宿主机目录挂载到 `/app/.blinko`（官方 `docker-compose.prod.yml` 示例为 `~/.blinko:/app/.blinko`）。

### 方式一：通过 GitHub 安装（推荐，官方流程）

插件已发布到公开 GitHub 仓库并按 Blinko 服务端要求提供 Release 压缩包：

- 仓库：`https://github.com/pjq1992-prog/daily-trace-blinko-plugin`
- Release：tag `v1.0.1`，资产 `release.zip`
- 下载地址：`https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.1/release.zip`（`release.zip` 根目录直接包含 `index.js`）

安装步骤：

1. 打开 Blinko（如 `http://192.168.3.161:1111`）→ 设置 → 插件设置。
2. 在「插件市场」页签点击「从 GitHub 安装」按钮（GitHub 图标）。
3. 输入 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin` 并点击安装。
4. Blinko 服务端会下载 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.1/release.zip`，解压到 `.blinko/plugins/<安装目录>/`，写入数据库 `plugin` 表；刷新页面后加载插件。
5. 刷新后在 设置 → 插件设置 → 已安装 中可看到已安装的插件，点击 ⚙ 可配置 API 地址；刷新页面后右下角会出现常驻「每日留痕」悬浮按钮（点击搜索/看日报），打开笔记编辑器仍会出现「每日留痕」工具栏图标，笔记右键菜单仍保留「在每日留痕中搜索」和「查看当日日报」。若未看到悬浮按钮，请强制刷新页面或清理 Blinko 静态缓存后再试。

说明：Blinko 的「从 GitHub 安装」会以仓库名（此处为 `daily-trace-blinko-plugin`）作为安装目录名与卡片标题，插件自身元数据中的 `name` 仍为 `daily-trace-entry`，不影响加载与设置保存。若希望以 `daily-trace-entry` 名称出现在插件市场，可按官方流程运行 `bun run release:publish` 提交市场审核。

开发/维护者重新发布时：

1. 修改版本号并构建：
   ```bash
   bun run build
   cd release && zip -r ../release.zip . && cd ..
   ```
2. 推送源码到 GitHub 仓库并创建对应 tag 的 Release（tag 需为 `v<version>`，资产名为 `release.zip`）。
3. 也可使用官方脚本（需配置好本仓库远端与 `gh` 登录）：
   ```bash
   bun run release:publish
   ```

### 方式二：本地开发模式加载（自托管调试，无需发布新版本）

适用于内网自托管实例调试，按官方文档「本地开发」流程：

1. 在本目录安装依赖并启动开发服务器：
   ```bash
   cd blinko-plugin
   bun install
   bun run dev
   ```
   终端会输出 WebSocket 地址（默认 `ws://<本机局域网IP>:8080`）和说明页 `http://localhost:3000`。
2. 打开 Blinko → 设置 → 插件设置 → 本地开发 → 添加本地插件。
3. 输入 `ws://<本机局域网IP>:8080` 并确认连接。
4. Blinko 会把开发构建保存到服务端 `.blinko/plugins/dev/` 并立即加载。开发服务器关闭后该加载方式失效；长期使用请采用方式一或方式三。

### 方式三：离线侧载 / 自定义镜像预装（无需 GitHub 访问）

如 Blinko 服务器无法访问 GitHub，也可以直接侧载已构建的 `release/index.js`：

1. 将产物复制到 Blinko 服务端插件目录（Docker 中对应挂载到 `/app/.blinko` 的数据目录）：
   ```bash
   mkdir -p "<Blinko 数据目录>/.blinko/plugins/daily-trace-entry"
   cp release/index.js "<Blinko 数据目录>/.blinko/plugins/daily-trace-entry/index.js"
   ```
2. 在 Blinko 数据库的 `plugin` 表登记一条记录（服务端只加载数据库中已登记的插件）。以官方 compose 默认的 PostgreSQL 为例：
   ```sql
   INSERT INTO plugin (metadata, path, "isUse", "isDev", "createdAt", "updatedAt")
   VALUES (
     '{"name":"daily-trace-entry","author":"每日留痕","url":"https://github.com/pjq1992-prog/daily-trace-blinko-plugin","version":"1.0.1","minAppVersion":"0.0.0","displayName":{"default":"Daily Trace Entry","zh":"每日留痕入口"},"description":{"default":"Search Daily Trace records and view daily summaries directly inside Blinko.","zh":"在 Blinko 中直接检索每日留痕记录、查看每日日报。"}}'::jsonb,
     '/plugins/daily-trace-entry/index.js',
     true,
     false,
     now(),
     now()
   );
   ```
   （如你的 Blinko 部署使用其他数据库，请按 `prisma/schema.prisma` 中 `model plugin` 的字段写入等价记录：`metadata` 至少含 `name`、`version`、`displayName`、`description`，`path` 为 `/plugins/daily-trace-entry/index.js`，`isUse=true`、`isDev=false`。）
3. 自定义镜像预装时，可在构建镜像阶段执行：
   ```dockerfile
   COPY blinko-plugin/release/index.js /app/.blinko/plugins/daily-trace-entry/index.js
   ```
   并在首次启动/迁移后向 `plugin` 表写入上述记录。
4. 刷新 Blinko 页面，打开 设置 → 插件设置 → 已安装，可看到「每日留痕入口」，点击 ⚙ 可配置 API 地址。

> 注意：直接从 GitHub 安装/市场安装由 Blinko 服务端负责下载解压，不需要手动复制文件；离线侧载才需要手动复制并登记数据库。

## 使用说明

1. **打开面板**：点击页面右下角常驻的「每日留痕」悬浮按钮（任意页面均可）；或在任意笔记编辑器的工具栏点击「每日留痕」图标；或在笔记卡片右键菜单选择「在每日留痕中搜索」/「查看当日日报」。
2. **搜索**：输入关键词（可同时选日期过滤和 limit），点击「搜索」或按回车。结果显示在面板下方，带加载/空结果/错误状态。
3. **今日日报**：点击「今日日报」按浏览器本地日期请求 `/daily/<today>.md` 并展示。
4. **修改 API 地址**：设置 → 插件设置 → 已安装 → 每日留痕入口 ⚙ → 修改「每日留痕 API 地址」→ 保存设置（输入空值会恢复默认地址）。
5. **接口约定**：本插件按以下 API 实现（跨域 fetch 可用）：
   - `GET <apiBase>/records?q=<关键词>&semantic=<可选>&day=YYYY-MM-DD&limit=20` → `text/markdown`
   - `GET <apiBase>/daily/<YYYY-MM-DD>.md` → `text/markdown`

## 依赖 API CORS 的说明

插件运行在 Blinko 页面（例如 `http://192.168.3.161:1111`），搜索/日报请求会跨域访问每日留痕 API（默认 `http://192.168.3.165:8787`）。因此：

- 每日留痕 API 必须允许 Blinko 页面来源的跨域请求（至少返回 `Access-Control-Allow-Origin`，如涉及预检需正确响应 `OPTIONS`）。
- 本插件不修改 API，仅使用浏览器 `fetch`；若 CORS 未放行或服务未启动，浏览器会抛出网络错误，面板会提示「无法连接到每日留痕服务：请检查 API 地址是否正确、服务是否已启动，以及 Blinko 页面跨域访问（CORS）是否已放行」。
- 若 Blinko 通过 HTTPS 访问而 API 为 HTTP，浏览器会因混合内容（Mixed Content）阻止请求；请保持同协议（内网 HTTP 访问 Blinko）或通过 HTTPS 反向代理暴露 API。
- 请求超时时间为 10 秒，超时会显示「请求超时」提示。

## 开发与构建

```bash
cd blinko-plugin
bun install          # 安装依赖（bun 1.4.4 验证）
bun test             # 离线单元测试（不依赖真实网络）
bun run typecheck    # tsc --noEmit 类型检查
bun run build        # vite build --mode production，输出 release/index.js
bun run dev          # blinko-cli dev server，本地开发热更新（WebSocket + 说明页）
```

本次交付的本地验证结果：

- `bun test`：51 个测试全部通过（5 个文件：URL 拼接、日期格式化、Markdown 安全转义/渲染、配置存储回退、笔记提取、fetch 超时/HTTP/网络错误处理、全局悬浮按钮挂载/去重/点击/恢复/清理）。
- `bun run typecheck`：通过（无报错）。
- `bun run build`：通过，生成 `release/index.js`（约 63 kB，ES 格式 + SystemJS 注册，仅此一个发布文件，无外部依赖）。

## 已知限制

- Markdown 渲染是安全优先的有限子集（标题、加粗、行内代码、列表、引用、分隔线、代码块）；不渲染表格、图片和链接。
- 全局入口为页面右下角固定悬浮按钮（v1.0.1 起）；工具栏图标仍由 Blinko 的 `addToolBarIcon` 渲染在笔记编辑器工具栏内，笔记右键菜单在 Blinko 笔记卡片上下文菜单中显示。
- 插件已发布到公开仓库 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin`（tag `v1.0.1`，资产 `release.zip`）；离线侧载仍需要手动登记数据库记录。
- Blinko 的「从 GitHub 安装」以仓库名作为安装目录名与卡片标题（本仓库为 `daily-trace-blinko-plugin`），插件自身 `name` 为 `daily-trace-entry`；如要进入插件市场需按官方流程提交审核。
