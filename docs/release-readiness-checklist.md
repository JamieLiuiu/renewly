# Release Readiness 上线前检查清单

## 1. 构建与运行
- [ ] `pnpm lint` 通过
- [ ] `pnpm build` 通过
- [ ] `pnpm preview` 可正常启动
- [ ] `dist/` 产物包含 `index.html`、静态资源、`404.html`

## 2. 路由与回退策略
- [ ] 已确认部署环境是否支持 SPA rewrite 到 `index.html`
- [ ] 支持 rewrite：深链接直达 `/stats`、`/settings`、`/subscriptions/:id` 正常
- [ ] 不支持 rewrite：`404.html` 兜底后可恢复深链接路径
- [ ] 未知路径行为可解释（回到首页或统一兜底）

## 3. 资源与 Head 信息
- [ ] `index.html` 含正确 `title`
- [ ] `meta description` 已配置
- [ ] `viewport` 含 `viewport-fit=cover`
- [ ] `theme-color` 已配置
- [ ] favicon 可正常加载
- [ ] 文档语言标记为 `zh-CN`

## 4. 本地存储边界
- [ ] 首次进入可自动初始化 `subscriptions/settings/meta`
- [ ] localStorage 中损坏 JSON 可自动回退，不白屏
- [ ] 设置非法枚举值可回退默认值
- [ ] 浏览器限制存储场景下应用可继续浏览（可能不持久化）

## 5. 核心路径走查
- [ ] 新增订阅后首页可见
- [ ] 编辑后详情与首页同步
- [ ] 删除后列表消失且刷新不恢复
- [ ] 统计页数据随增删改变化
- [ ] 设置主币种与排序变更后即时生效，刷新后保留

## 6. 风险记录（发布前必须确认）
- [ ] 已记录当前残留风险
- [ ] 已确认风险是否阻断发布
- [ ] 已有回滚方案（保留上一版静态产物）

## 7. 本轮已知风险（当前基线）
- 轻量静态路由依赖浏览器 History API；极端老旧 WebView 可能兼容性较差
- 浏览器隐私模式或配额受限时，数据可能无法持久化
- 统计为 MVP 近似算法，非财务级精度
