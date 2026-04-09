# Renewly MVP

Renewly 是一个移动端优先的订阅管理 MVP，当前已完成：
- 首页、订阅新增/编辑/详情、统计、设置
- 本地数据闭环（`localStorage`）
- 静态路由方案（无 `react-router`）

## 技术栈
- Vite + React + TypeScript
- Tailwind CSS v4
- 本地持久化：`localStorage`

## 本地开发
```bash
pnpm install
pnpm dev
```

默认开发地址：`http://localhost:5174`

## 生产构建与预览
```bash
pnpm lint
pnpm build
pnpm preview
```

构建产物目录：`dist/`

## 静态部署说明（平台无关）
本项目是 SPA，部署时需要考虑深链接刷新（例如 `/stats`、`/subscriptions/:id`）。

### 方案 A：托管平台支持 Rewrite（推荐）
- 将所有非静态资源请求 rewrite 到 `index.html`
- 这样直接访问深链接也能正确进入应用路由

### 方案 B：托管平台不支持 Rewrite
- 项目已提供 `public/404.html`
- 当深链接触发 404 时，`404.html` 会把原始路径写入 `sessionStorage`，再跳回 `/`
- 应用启动时会恢复原始路径并继续渲染对应页面

## 路由清单（MVP）
- `/`
- `/subscriptions/library`
- `/subscriptions/new`
- `/subscriptions/:id`
- `/subscriptions/:id/edit`
- `/stats`
- `/settings`

## 本地数据与排障
固定 key：
- `renewly.subscriptions`
- `renewly.settings`
- `renewly.meta`

排障建议：
- 若数据异常，可在浏览器开发者工具中清除以上 key 后刷新
- 应用对损坏 JSON 和非法设置值有回退逻辑
- 若浏览器禁用存储（隐私模式/配额问题），应用可继续运行，但持久化可能失效

## Cloudflare 后续部署注意点（本轮不接入配置）
- 保持根路径部署（`/`）
- 若使用 Cloudflare Pages，优先启用 SPA fallback 到 `index.html`
- 若未启用 rewrite，保留当前 `404.html` 兜底能力
- 部署后需重点验证深链接刷新、`localStorage` 持久化、移动端安全区表现

## 发布前检查
- 上线前检查清单：`docs/release-readiness-checklist.md`
- 真机冒烟清单：`docs/mobile-smoke-test-checklist.md`
