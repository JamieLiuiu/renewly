# Renewly Phase 1 基线锁定与验收记录

## 1. 文档目的
本文件用于将 Phase 1 的“规则钉住”结果固化为单一执行基线，供 Phase 2 及后续阶段直接引用。

生效日期：2026-04-09

---

## 2. 基线文档（唯一事实源）
以下 5 份文档已锁定为后续开发唯一事实源：

1. `docs/renewly-mvp-prd.md`
2. `docs/renewly-ui-spec.md`
3. `docs/renewly-component-architecture.md`
4. `docs/renewly-data-storage-design.md`
5. `plans/renewly-phase-1-plan.md`

执行约束：
- 后续实现必须先阅读以上文档再开发。
- 如发生冲突，以本清单中的基线决议为准，并回写文档统一口径。

---

## 3. 阶段范围锁定
Phase 1 只做规则收口，不做业务代码实现。

本阶段允许：
- 文档归档、规范统一、验收清单固化
- 路由/组件/数据模型/视觉基线的定义与锁定

本阶段禁止：
- 页面 UI 开发
- 存储接入与 CRUD 实现
- 图表逻辑实现
- 交互闭环开发
- 新依赖引入

固定产品功能范围（用于后续阶段）：
- Home（首页）
- Create Subscription（新增）
- Edit Subscription（编辑）
- Subscription Detail（详情）
- Stats（统计）
- Settings（设置）

明确排除（MVP 非目标）：
- 登录注册
- 真实后端与多端同步
- 支付接入
- 推送通知
- 协作、导出报表、高级筛选

---

## 4. 路由与组件优先级锁定（供 Phase 2 执行）
固定路由：
- `/`
- `/subscriptions/new`
- `/subscriptions/:id`
- `/subscriptions/:id/edit`
- `/stats`
- `/settings`

第一批基础组件（必须优先实现）：
- `PageShell`
- `MobileHeader`
- `BottomTabBar`
- `SectionCard`
- `IconButton`
- `FormRow`
- `SummaryBannerCard`
- `BaseSheet`

---

## 5. 数据与存储契约锁定（规范层）
固定实体：
- `Subscription`
- `AppSettings`
- `StorageMeta`

固定本地存储 key：
- `renewly.subscriptions`
- `renewly.settings`
- `renewly.meta`

固定工程约束：
- 页面层禁止直接读写 localStorage。
- 数据链路固定为：`Page -> Hook -> Service -> Storage`。
- 日期字段使用 `YYYY-MM-DD`，系统时间字段使用 ISO 字符串。
- 默认值、容错、缺字段补齐、非法值回退按 `renewly-data-storage-design.md` 执行。

---

## 6. UI 参考图映射锁定（视觉验收基准）
- Home：`product_images/IMG_5251.PNG`
- 新增库页：`product_images/IMG_5252.PNG`
- 新增/编辑表单：`product_images/IMG_5249.PNG`、`product_images/IMG_5253.PNG`
- 详情页：`product_images/IMG_5248.PNG`、`product_images/IMG_5250.PNG`
- 统计页：`product_images/IMG_5254.PNG`
- 设置页：`product_images/IMG_5255.PNG`、`product_images/IMG_5256.PNG`

说明：
- 后续页面还原时，优先匹配页面骨架、卡片比例、圆角、留白、色彩倾向与层级节奏。
- 禁止直接套用默认桌面风 shadcn 样式。

---

## 7. 验收记录（Phase 1）
验收项与结果：

1. 文档完整性检查：通过  
结果：5 份基线文档均存在、可读、命名一致。

2. 约束一致性检查：通过  
结果：PRD / UI / 架构 / 存储在路由命名、组件职责、字段命名、数据链路上无冲突。

3. 视觉基线检查：通过  
结果：6 类目标页面均有对应参考图映射，无“无图开发”页面。

4. 阶段边界检查：通过  
结果：Phase 1 仅完成规范基线固化，不包含业务代码实现与依赖扩展。

---

## 8. Phase 2 开发入口
下一阶段直接按已锁定基线执行：
- 基础壳与路由骨架
- token 体系
- 第一批通用组件

不需要重新讨论本文件已锁定项，除非业务目标发生变更。
