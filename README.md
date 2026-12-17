# 每日留痕入口（Blinko 插件）

`daily-trace-entry` 是一个符合 Blinko 官方插件规范的入口插件：在 Blinko 前端页面内，挂载全局悬浮入口按钮，并通过 `window.Blinko` API 注册工具栏图标与笔记右键菜单，直接检索「每日留痕」本机 API 的记录并查看每日日报。

- 插件标识：`daily-trace-entry`
- GitHub 仓库：<https://github.com/pjq1992-prog/daily-trace-blinko-plugin>
- 发布包地址：<https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.4/release.zip>
- 默认 API 地址：`http://192.168.3.165:8787`
- 构建产物：`release/index.js`（已随源码提交，可直接安装）
- 参考规范：官方模板 `blinko-space/blinko-plugin-template`、[插件开发文档](https://docs.blinko.space/zh/plugins/get-started)、[插件 API 参考](https://docs.blinko.space/zh/plugins/api-reference)、[设置面板](https://docs.blinko.space/zh/plugins/setting-panel)

## v1.0.4 更新要点

- **修复面板关闭后悬浮按钮不恢复**：线上实测 Blinko 的 `showDialog` 关闭时直接清空容器 `innerHTML`，Preact 子树不会正常卸载，App 的 `useEffect` cleanup 不一定触发 `dt-panel-close`，导致按钮一直保持 `dt-floating-hidden`。v1.0.4 将面板打开状态改为**以 DOM 实际存在为准**（`hasOpenPanel(doc) = !!doc.querySelector('.dt-root, .dt-overlay')`，不含悬浮按钮自身）：`MutationObserver` 回调、1.5 秒 interval 兜底、`ensureMounted` 以及 pointerdown / click 处理前后都会调用 `syncVisibility()`——检测到面板节点即隐藏按钮，面板节点从 DOM 移除后立即移除隐藏类并恢复可点击/可拖动。`dt-panel-open` / `dt-panel-close` 事件仍保留作为辅助，但即使未触发也能恢复；隐藏/显示过程不会重置用户拖动后的内联位置样式与 `dt-floating-pos-v1` 记忆。
- **回归验证**：更新 `floating` 测试覆盖「面板 DOM 存在时隐藏 → DOM 清除后恢复显示并可点击」，以及无事件时通过 observer/interval/pointer/click 同步恢复、隐藏期间按钮仍挂载、隐藏/恢复后保留拖动位置并继续可拖动；原有拖动阈值、边界 clamp、左右吸附、比例持久化与 resize clamp 测试继续通过（`bun test` 111 个测试全过）。

## v1.0.3 更新要点

- **附件点击打开与图片内嵌预览**：卡片「匹配附件」与带 `filename` 的高亮片段中的文件名变为可点击链接（`<a>` chip，带文件图标与外链提示）。图片类附件（mime 为 `image/*` 且排除 HEIC/HEIF/TIFF 等难解码格式，或扩展名 png/jpg/jpeg/gif/webp/bmp/avif）点击时打开**内嵌图片预览 lightbox**（不跳走，右键/长按仍可按真实 `href` 新标签打开）；非图片附件（PDF 等）点击按 `href` 新标签打开，由浏览器原生预览或由后端 `Content-Disposition` 决定预览/下载。
- **查看全部附件**：当后端在 `/records.json` 返回 `all_attachments`（全部附件，含未匹配项）且匹配附件未覆盖全部附件时，卡片显示「查看全部 N 个附件」按钮，展开后列出全部附件（每项可点，命中项带「匹配」小徽章），再点收起；旧后端无 `all_attachments` 时兼容回退并保留「另有 N 个附件未匹配」提示。
- **文件访问 Token 设置（可选）**：设置面板新增「文件访问 Token（可选）」密码输入框，保存时同时保存 `apiBase` 与 `fileToken`（Blinko 插件配置键 `fileToken`，localStorage 回退键 `daily-trace-entry:fileToken`）。填写后附件与预览 URL 会附带 `?token=<token>` 以通过后端可选的 `FILE_ACCESS_TOKEN` 校验；留空则不带 token。
- **悬浮按钮可拖动**：`#dt-floating-entry` 使用 Pointer Events 支持鼠标/触屏/触控笔拖动（阈值 5px 区分点击与拖动，拖动结束抑制误触 click），始终限制在视口内（8px 边距），松手吸附最近左右边缘并平滑过渡；位置以比例 `{xRatio, yRatio}` 持久化到 localStorage `dt-floating-pos-v1`，刷新/旋转/窗口尺寸变化后自动恢复并重新 clamp。移动端（≤768px）默认位置自动上移到 Blinko 底部导航栏上方（`bottom: calc(80px + env(safe-area-inset-bottom, 0px)); right: 12px`）。打开搜索/日报面板时悬浮按钮自动隐藏，关闭后恢复；设置面板新增「恢复悬浮按钮默认位置」按钮（清除位置记忆并恢复默认 CSS 位置）。
- **图片预览 lightbox**：全屏暗色遮罩（插件作用域样式、`z-index: 100000`），居中展示图片并自适应移动/桌面尺寸；含加载中、加载失败提示（提示新标签打开或检查 token）；顶部/底部显示文件名与「新标签打开」「下载」（`?download=1`）「关闭」按钮；点击遮罩或按 Esc 关闭，打开时锁定背景滚动；旧数据无附件 `id` 时回退为不可点击纯文本。

## v1.0.2 更新要点

- 搜索改为请求结构化接口 `GET <apiBase>/records.json?q=...&day=YYYY-MM-DD&limit=20`（10 秒超时），按返回的 `highlights` / `entities` / `attachments` 渲染**仅与关键词关联**的片段、标签与附件，不再把整条记录 Markdown 全部铺开。
- 全新卡片化搜索结果界面：与 Blinko 主题变量（`--secondbackground`、`--foreground`、`--border`、`--primary`、`--radius` 等）统一，支持明/暗主题与 390px 手机宽度；每条记录显示标题、日期/类型/状态徽章、匹配片段（关键词安全转义后 `<mark>` 高亮）、匹配标签与匹配附件，并提示被隐藏的无关标签/未匹配附件数量。
- 精简搜索栏：仅保留关键词输入、紧凑日期过滤、「搜索」与「今日日报」按钮；移除 Limit 输入框与顶部 API 地址行（API 地址在设置面板中配置），支持回车搜索、加载骨架/加载态、结果摘要行与筛选 chips（可单独清除或重置）、无结果空状态、出错友好提示与重试。
- 「今日日报」继续请求 `/daily/<today>.md` 并以安全 Markdown 渲染在独立面板中，带「返回搜索」；全局悬浮按钮 `#dt-floating-entry`、工具栏图标、笔记右键菜单、设置面板与 i18n 行为保持不变。

## 功能

0. **全局悬浮按钮（v1.0.1 新增，v1.0.3 支持拖动）**
   - 插件 `init()` 时向 `document.body` 注入固定定位按钮 `#dt-floating-entry`（文字「每日留痕」+ 内联搜索图标），桌面默认在页面右下角（`right: 16px; bottom: calc(16px + env(safe-area-inset-bottom))`），移动端（`≤768px`）默认上移到 Blinko 底部导航栏上方（`right: 12px; bottom: calc(80px + env(safe-area-inset-bottom, 0px))`），触控尺寸 ≥ 44px，`z-index: 9999`。
   - 不依赖编辑器工具栏，登录后任意 Blinko 页面（桌面与手机浏览器）都可见；点击后优先通过 `window.Blinko.showDialog({title, size:"lg", content})` 打开展示现有搜索/日报面板，`showDialog` 不可用时退回自建浮层。
   - 支持 Pointer Events 拖动（鼠标/触屏/触控笔）：`touch-action: none; user-select: none; cursor: grab`，仅主指针生效；移动超过 5px 进入拖动态（`cursor: grabbing`、禁用过渡），实时更新 `left/top` 并限制在视口内（8px 边距），拖动结束抑制一次 click；未超过阈值按普通点击打开面板。松手吸附最近左右边缘（保留当前 y，平滑过渡）；位置以比例持久化到 localStorage `dt-floating-pos-v1`，加载/窗口 resize/旋转后恢复并重新 clamp；无记忆时使用默认 CSS 位置。
   - 面板打开期间（含 fallback overlay 路径）隐藏按钮，关闭后恢复：以 DOM 实际存在（`.dt-root` / `.dt-overlay`）为主机制，`MutationObserver`、定时检查及 pointerdown/click 前后同步可见性；`dt-panel-open` / `dt-panel-close` 事件作为辅助。即使 Blinko `showDialog` 直接清空 `innerHTML` 导致不触发事件，按钮也会在 DOM 移除后自动恢复显示/可点击/可拖动，并保留拖动位置。隐藏期间按钮仍在 DOM 中。设置面板提供「恢复悬浮按钮默认位置」按钮（清除 localStorage 并恢复默认 CSS 位置）。
   - 按钮样式由 `<style id="dt-floating-entry-style">` 注入到 `document.head`；采用半透明深色背景 + 高对比文字与 `currentColor` 图标，浅色/深色主题下均可辨认。
   - 通过 `MutationObserver` + 1.5 秒定时兜底检查保证 SPA 路由切换/前端重渲染后按钮仍挂载且不重复，并同步面板 DOM 显隐状态；插件 `destroy()` 时移除按钮、监听器、观察器、定时器与样式（保留位置记忆 localStorage）。
   - 刷新 Blinko 页面后出现常驻「每日留痕」悬浮按钮，点击即可搜索记录 / 查看日报；如未看到请强制刷新页面或清理浏览器缓存。

1. **工具栏入口**
   - 通过 `window.Blinko.addToolBarIcon` 注册「每日留痕」图标（显示在 Blinko 笔记编辑器的工具栏中）。
   - 点击后通过 `window.Blinko.showDialog` 打开插件面板（若 `showDialog` 不可用则自动退回自建浮层）。
   - 搜索栏：主界面只保留关键词输入、紧凑日期过滤（可选，留空为浏览模式）、「搜索」主按钮与「今日日报」次按钮；回车即可搜索；不再显示 Limit 输入框与顶部 API 地址行（API 地址在设置面板中修改）。
   - 搜索请求：`GET <apiBase>/records.json?q=<关键词>&day=YYYY-MM-DD&limit=20`（`limit` 固定 20，10 秒超时，`Accept: application/json`）。返回 JSON 的 `highlights` / `entities` / `attachments` 由后端按关键词过滤，插件只渲染这些匹配项；旧记录字段缺失/null 时安全回退。无结果、`ok:false`、非 2xx、超时与网络错误均给出中文提示与重试按钮。
   - 结果摘要行：显示「找到 N 条相关记录」（若 `returned < total` 注明「显示前 returned 条」）、当前筛选条件 chips（关键词/日期，可单独清除或「重置」）；关键词搜索时提示「仅显示与关键词关联的内容」。
   - 记录卡片：圆角卡片 + 标题（缺省「未命名记录」）+ 日期/类型（PDF/图片/语音/备忘/待办/其他）/状态（待确认 warning，done 不显示）徽章；匹配片段按字段标签（标题/摘要/正文/附件文字/附件描述）展示 `excerpt`，附件类附 `filename`；关键词按空白切分、大小写不敏感，源码 HTML 先安全转义再用 `<mark>` 高亮；匹配标签中文映射（人物/机构/项目/地点/金额/日期/状态/关键词/类型）以 chips 排列，超过部分显示「共 N 个标签，已隐藏 N 个无关标签」。
   - 附件交互：匹配附件为可点击 chip 链接（`<a href="<apiBase>/files/<id>?token=...&download=1">`，无 `id` 的旧附件回退不可点击纯文本）；图片类点击打开内嵌 lightbox 预览（右键/长按仍可新标签打开），非图片按 href 新标签打开。带 `filename` 的高亮片段在能匹配到记录附件时同样可点击，否则显示纯文本。
   - 查看全部附件：当后端返回 `all_attachments` 且存在未展示附件（`attachment_total > matched` 或存在未展示项）时显示「查看全部 N 个附件」按钮，展开后列出全部附件并给命中项加「匹配」小徽章，再点收起；旧后端无 `all_attachments` 时回退为匹配附件并保留「另有 N 个附件未匹配」降级提示。
   - 状态与日报：未搜索时展示简洁引导与示例关键词（发票/合同/项目名）；空结果显示「没有找到与「xxx」相关的记录」及建议；加载中显示轻量提示与骨架卡片；「今日日报」按本地日期请求 `<apiBase>/daily/<today>.md`，在卡片面板中以安全 Markdown 白名单渲染（不生成链接、不注入未转义 HTML），并提供「返回搜索」。

2. **笔记右键菜单**
   - 「在每日留痕中搜索」：优先使用笔记 `title` 作为 `q`；无标题时取 `content` 前 30 个字符（合并空白后按 Unicode 码点截取），打开面板并自动执行搜索。
   - 「查看当日日报」：取笔记 `createdAt`（不可用时退回 `updatedAt`/今天）的本地日期，打开面板并自动请求该日日报。

3. **设置**
   - 插件启用设置面板（`withSettingPanel = true`），在 Blinko「设置 → 插件设置 → 已安装」中点击「每日留痕入口」旁的 ⚙ 打开。
   - API Base URL 可配置，默认 `http://192.168.3.165:8787`，保存时自动去除首尾空白与末尾 `/`。
   - 「文件访问 Token（可选）」密码输入框：填写后端 `FILE_ACCESS_TOKEN` 同一 token 后，附件与预览 URL 附带 `?token=…`；留空不携带 token。保存时同时保存 `apiBase` 与 `fileToken`。
   - 「恢复悬浮按钮默认位置」按钮：清除 localStorage `dt-floating-pos-v1` 并移除悬浮按钮内联位置，恢复桌面/移动端默认 CSS 位置。
   - 优先使用 Blinko 插件配置 API（`window.Blinko.api.config.getPluginConfig / setPluginConfig`，键为 `apiBase` 与 `fileToken`）；不可用时自动退回 `localStorage`（键 `daily-trace-entry:apiBase` 与 `daily-trace-entry:fileToken`）。请求带 10 秒超时，网络/CORS 失败、HTTP 非 2xx、超时都会给出明确中文提示。

4. **插件元数据**
   - `plugin.json` 包含 `name`、`author`、`url`、`version`、`minAppVersion`、`displayName`（含中文）、`description`（含中文）、`readme`。
   - `plugin.json` 已填写真实仓库地址 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin`、版本 `1.0.4`，并包含中英文 `displayName`/`description` 与 `readme` 指向；如迁移仓库只需同步修改该 `url`。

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
│       ├── api.ts         # URL 拼接、日期格式化、JSON/Markdown fetch 超时与错误归类
│       ├── config.ts      # Blinko 配置存储 + localStorage 回退
│       ├── markdown.ts    # HTML 安全转义与安全 Markdown 渲染
│       ├── records.ts     # /records.json 类型归一化、关键词高亮、卡片视图模型与标签映射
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
- Release：tag `v1.0.4`，资产 `release.zip`
- 下载地址：`https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.4/release.zip`（`release.zip` 根目录直接包含 `index.js`）

安装步骤：

1. 打开 Blinko（如 `http://192.168.3.161:1111`）→ 设置 → 插件设置。
2. 在「插件市场」页签点击「从 GitHub 安装」按钮（GitHub 图标）。
3. 输入 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin` 并点击安装。
4. Blinko 服务端会下载 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin/releases/download/v1.0.4/release.zip`，解压到 `.blinko/plugins/<安装目录>/`，写入数据库 `plugin` 表；刷新页面后加载插件。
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
     '{"name":"daily-trace-entry","author":"每日留痕","url":"https://github.com/pjq1992-prog/daily-trace-blinko-plugin","version":"1.0.4","minAppVersion":"0.0.0","displayName":{"default":"Daily Trace Entry","zh":"每日留痕入口"},"description":{"default":"Search Daily Trace records and view daily summaries directly inside Blinko.","zh":"在 Blinko 中直接检索每日留痕记录、查看每日日报。"}}'::jsonb,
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
2. **搜索**：输入关键词（可同时选日期过滤），点击「搜索」或按回车。结果以卡片展示仅与关键词关联的匹配片段/标签/附件；仅选日期时为浏览模式（展示摘要预览），带加载/空结果/错误状态。
3. **今日日报**：点击「今日日报」按浏览器本地日期请求 `/daily/<today>.md` 并展示。
4. **修改 API 地址 / 文件 Token / 恢复悬浮按钮位置**：设置 → 插件设置 → 已安装 → 每日留痕入口 ⚙ → 修改「每日留痕 API 地址」/「文件访问 Token（可选）」→ 保存设置（API 地址输入空值会恢复默认地址）；点击「恢复悬浮按钮默认位置」恢复默认位置。
5. **点击附件 / 图片预览 / 拖动悬浮按钮**：在搜索结果卡片点击匹配附件或高亮中的文件名；图片打开内嵌预览，非图片新标签打开。按住悬浮按钮（移动超过约 5px）可拖动并自动吸附左右边缘，位置自动记忆。
6. **接口约定**：本插件按以下 API 实现（跨域 fetch 可用）：
   - `GET <apiBase>/records.json?q=<关键词>&semantic=<可选>&day=YYYY-MM-DD&limit=20` → JSON（`{ok, query, total, returned, records:[{title, kind, status, highlights, entities, attachments:[{id, filename, path, mime, kind, matched}], all_attachments:[{id, filename, mime, kind, matched}], entity_total, attachment_total}]}`；旧后端缺少 `id/mime/kind/all_attachments` 时兼容回退）
   - `GET <apiBase>/daily/<YYYY-MM-DD>.md` → `text/markdown`
   - `GET <apiBase>/files/<attachment_id>[?token=<fileToken>][&download=1]` → 附件原文件（默认 inline，`download=1` 强制下载；后端设置 `FILE_ACCESS_TOKEN` 时需带 token）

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

- `bun test`：111 个测试全部通过（6 个文件：URL 拼接（含 `/files/` 与 token/download 参数）、日期格式化、Markdown 安全转义/渲染、`/records.json` 客户端与错误处理、配置存储回退（含 `fileToken`）、笔记提取、关键词高亮转义、匹配项过滤/卡片模型/全部附件/图片类型判断、全局悬浮按钮（拖动/阈值/边界/吸附/比例持久化/恢复/resize clamp/面板 DOM 存在检测避让/恢复默认位置））。
- `bun run typecheck`：通过（无报错）。
- `bun run build`：通过，生成 `release/index.js`（ES 格式 + SystemJS 注册，仅此一个发布文件，无外部依赖）。

## 已知限制

- Markdown 渲染是安全优先的有限子集（标题、加粗、行内代码、列表、引用、分隔线、代码块）；不渲染表格、图片和链接。
- 全局入口为固定悬浮按钮（v1.0.1 起，v1.0.3 起可拖动并记忆位置）；工具栏图标仍由 Blinko 的 `addToolBarIcon` 渲染在笔记编辑器工具栏内，笔记右键菜单在 Blinko 笔记卡片上下文菜单中显示。
- 图片内嵌预览支持浏览器可解码的常见格式（png/jpg/jpeg/gif/webp/bmp/avif）；HEIC/HEIF/TIFF 等浏览器难解码格式会按普通附件新标签打开。若后端启用了 `FILE_ACCESS_TOKEN`，需在设置面板填写同一 Token，否则图片预览会加载失败并提示检查 Token。
- 插件已发布到公开仓库 `https://github.com/pjq1992-prog/daily-trace-blinko-plugin`（tag `v1.0.4`，资产 `release.zip`）；离线侧载仍需要手动登记数据库记录。
- 搜索结果精准展示依赖后端 `/records.json` 的结构化契约；旧后端仅提供 `/records` Markdown 时搜索会返回友好错误提示。
- Blinko 的「从 GitHub 安装」以仓库名作为安装目录名与卡片标题（本仓库为 `daily-trace-blinko-plugin`），插件自身 `name` 为 `daily-trace-entry`；如要进入插件市场需按官方流程提交审核。
