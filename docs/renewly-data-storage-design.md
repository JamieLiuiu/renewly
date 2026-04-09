# Renewly 数据存储方案设计

## 1. 文档目的
本文档用于约束 Renewly MVP 阶段的数据存储方式、数据结构、持久化接口、默认值策略、日期与 ID 规范、派生数据计算原则以及未来可升级边界。

它的作用不是替代 PRD、UI 规范或组件架构文档，而是补齐“数据怎么存、怎么读、怎么演进”这件事的统一规则，避免后续 AI 在阶段三、阶段四执行时各自发挥，导致：

- 存储 key 命名混乱
- 页面字段命名不一致
- 日期格式不统一
- settings 默认值缺失
- 统计结果和源数据混存
- 页面直接读写 localStorage
- 后期升级困难

---

## 2. 适用范围
本文档适用于 Renewly 的 MVP 阶段，覆盖以下对象：

- 订阅实体（subscriptions）
- 应用设置（settings）
- 存储元信息（meta）

当前不覆盖：
- 远程服务端数据库
- 账户系统
- 多端同步
- 推送任务中心
- 图片文件二进制缓存
- 复杂离线同步冲突处理

---

## 3. 读取阶段要求
这份文档应在以下阶段被 AI 读取：

### 阶段一
必须读取，作为项目底层数据规则基线。

### 阶段二
建议读取，确保组件设计不偏离后续数据承载结构。

### 阶段三
建议读取，防止静态页面字段命名先写乱。

### 阶段四
必须严格按本文档执行，因为该阶段正式接入本地存储、service、hooks 和业务闭环。

### 阶段五
用于验收核对，不作为主要实现依据。

结论：**正常应从阶段一开始读取。**

---

## 4. 存储目标
MVP 阶段的数据存储目标只有三个：

1. 让用户本地新增、编辑、删除的订阅在刷新后仍然存在
2. 让设置项在刷新后仍然存在
3. 让首页、详情页、统计页都基于同一份源数据计算

MVP 不追求：
- 超大规模数据量
- 高级查询能力
- 跨设备同步
- 复杂缓存策略

---

## 5. 技术选型

## 5.1 MVP 选型
MVP 阶段统一采用：

- `localStorage`

## 5.2 选择原因
选择 localStorage 的原因：

- 数据量小，足够承载 MVP
- 结构简单，实现成本低
- 调试方便
- AI 更容易稳定输出
- 页面刷新持久化需求已满足

## 5.3 当前不选 IndexedDB 的原因
当前阶段不优先使用 IndexedDB，原因如下：

- 会增加实现复杂度
- 需要更多异步封装和兼容逻辑
- 对当前项目规模属于过度设计
- 不利于快速迭代和 AI 分阶段接力

## 5.4 未来升级到 IndexedDB 的条件
满足以下任一条件时，可评估升级：

- 单用户本地账单历史记录显著增多
- 本地图标缓存、附件缓存增多
- 搜索、筛选、排序条件明显变复杂
- 数据规模已不适合整体序列化读写
- 需要更强的查询与索引能力

---

## 6. 存储 key 设计

## 6.1 统一命名规范
所有 storage key 必须使用统一前缀：

```txt
renewly.<domain>
```

## 6.2 MVP 阶段固定 key
```txt
renewly.subscriptions
renewly.settings
renewly.meta
```

## 6.3 后续可扩展 key 预留
```txt
renewly.icons
renewly.cache.presets
renewly.migrations
```

## 6.4 约束
- 不允许页面自己拼接临时 key
- 不允许出现 `subscriptions`, `app_settings`, `renewly-data` 这类风格混乱命名
- 所有 key 必须集中定义在 storage 常量文件中

建议新增：
```txt
src/lib/storage/storageKeys.ts
```

---

## 7. 核心数据模型

## 7.1 Subscription
```ts
type Subscription = {
  id: string
  name: string
  iconType: "preset" | "upload" | "appstore"
  icon: string
  category: SubscriptionCategory
  price: number
  currency: CurrencyCode
  billingCycle: BillingCycle
  trialCycle?: TrialCycle | null
  startDate: string
  endDate?: string | null
  reminderDays: number | null
  note?: string
  source: "manual" | "preset"
  status: "active" | "expired" | "cancelled"
  nextBillingDate?: string | null
  isCurrentPeriodPaid?: boolean
  createdAt: string
  updatedAt: string
}
```

## 7.2 AppSettings
```ts
type AppSettings = {
  primaryCurrency: CurrencyCode
  themeMode: "light" | "dark" | "system"
  language: "system" | "zh-CN" | "en-US"
  homeSort: "amount-desc" | "next-billing-asc" | "name-asc"
  revenueCatId: string
}
```

## 7.3 StorageMeta
```ts
type StorageMeta = {
  version: number
  updatedAt: string
}
```

---

## 8. 存储结构设计

## 8.1 subscriptions 存储结构
不要直接裸存数组，建议统一存对象，便于后续迁移和扩展：

```ts
type SubscriptionStore = {
  version: number
  updatedAt: string
  items: Subscription[]
}
```

### 说明
- `version`：用于未来结构迁移
- `updatedAt`：记录最近更新时间
- `items`：订阅实体数组

## 8.2 settings 存储结构
```ts
type SettingsStore = {
  version: number
  updatedAt: string
  settings: AppSettings
}
```

## 8.3 meta 存储结构
```ts
type MetaStore = {
  version: number
  updatedAt: string
}
```

### 说明
`meta` 用于全局版本信息和迁移辅助，MVP 阶段可以比较轻量。

---

## 9. 默认值策略

## 9.1 默认设置值
```ts
const DEFAULT_SETTINGS: AppSettings = {
  primaryCurrency: "CNY",
  themeMode: "system",
  language: "system",
  homeSort: "amount-desc",
  revenueCatId: "",
}
```

## 9.2 默认 store 值
```ts
const DEFAULT_SUBSCRIPTION_STORE: SubscriptionStore = {
  version: 1,
  updatedAt: "",
  items: [],
}

const DEFAULT_SETTINGS_STORE: SettingsStore = {
  version: 1,
  updatedAt: "",
  settings: DEFAULT_SETTINGS,
}

const DEFAULT_META_STORE: MetaStore = {
  version: 1,
  updatedAt: "",
}
```

## 9.3 初始化策略
首次打开应用时：

- 若 `renewly.subscriptions` 不存在，则初始化为空 store
- 若 `renewly.settings` 不存在，则初始化为默认设置
- 若 `renewly.meta` 不存在，则初始化默认版本信息

## 9.4 缺字段补齐策略
当读取到的 settings 或 store 缺少字段时：

- 使用默认值补齐缺失字段
- 非法枚举值回退到默认值
- 不因单个字段异常导致整个应用崩溃

---

## 10. ID 规范

## 10.1 统一类型
所有业务实体 ID 统一为：

```ts
id: string
```

## 10.2 生成规则
优先使用：

```ts
crypto.randomUUID()
```

若运行环境不支持，则 fallback 为：

- 时间戳
- 随机字符串

例如：
```ts
sub_1712456789_ab12cd
```

## 10.3 约束
- 不允许一个页面用 number，另一个页面用 string
- 不允许用数组下标代替实体 ID
- 不允许在 UI 层自行拼接临时 ID

---

## 11. 日期与时间规范

## 11.1 业务日期字段
以下字段统一使用：

```txt
YYYY-MM-DD
```

适用字段：
- `startDate`
- `endDate`
- `nextBillingDate`

原因：
- 对订阅类业务够用
- 易于展示和比较
- 不受时区细节影响太大

## 11.2 系统时间字段
以下字段统一使用完整 ISO 字符串：

```txt
YYYY-MM-DDTHH:mm:ss.sssZ
```

适用字段：
- `createdAt`
- `updatedAt`
- store 内部 `updatedAt`

## 11.3 约束
- 不允许混用时间戳、Date 对象、格式化字符串而无统一规则
- 页面展示时再做格式化，不要把展示文案直接存入数据层

---

## 12. 派生数据原则

## 12.1 只存源数据，不存派生统计结果
必须明确：

- **首页汇总**
- **统计页总金额**
- **分类占比**
- **柱状图序列**
- **账单历史推导结果**

这些都属于派生数据，不进入持久化层单独存储。

## 12.2 原因
这样设计的原因：

- 避免源数据修改后派生数据过期
- 避免多处同步更新带来脏数据
- 降低数据结构复杂度
- 更利于调试和迭代

## 12.3 结论
存储层只持久化：
- subscriptions
- settings
- meta

统计页和首页展示数据必须通过 utils / hooks 动态计算。

---

## 13. Service 层接口设计

## 13.1 subscriptions service
建议文件：

```txt
src/features/subscriptions/services/subscriptionStorage.ts
```

建议接口：

```ts
getStore(): SubscriptionStore
getAll(): Subscription[]
getById(id: string): Subscription | null
create(payload: Subscription): Subscription
update(id: string, patch: Partial<Subscription>): Subscription | null
remove(id: string): boolean
replaceAll(items: Subscription[]): Subscription[]
clear(): void
```

## 13.2 settings service
建议文件：

```txt
src/features/settings/services/settingsStorage.ts
```

建议接口：

```ts
getStore(): SettingsStore
getSettings(): AppSettings
updateSettings(patch: Partial<AppSettings>): AppSettings
resetSettings(): AppSettings
```

## 13.3 meta service
如需要可单独封装：

```ts
getMeta(): MetaStore
setMeta(patch: Partial<MetaStore>): MetaStore
```

## 13.4 接口约束
- 页面层不得直接读写 localStorage
- hooks 层优先通过 service 获取与更新
- service 负责序列化、反序列化、默认值修复、错误兜底

---

## 14. Hook 调用约束

建议：

- 页面只调用 hooks
- hooks 再调用 service
- service 才接触浏览器存储

推荐链路：

```txt
Page -> Hook -> Service -> localStorage
```

禁止链路：

```txt
Page -> localStorage
Page -> JSON.parse(localStorage.getItem(...))
```

### 原因
- 避免页面层变脆
- 避免重复写解析逻辑
- 利于未来替换存储介质
- 更适合 AI 持续接力开发

---

## 15. CRUD 行为规则

## 15.1 create
创建订阅时必须：

- 生成稳定 string id
- 自动填充 `createdAt`
- 自动填充 `updatedAt`
- 默认 `status` 为 `active`（除非明确特殊情况）

## 15.2 update
更新订阅时必须：

- 仅更新允许字段
- 自动刷新 `updatedAt`
- 保留原始 `createdAt`
- 若更新后 endDate 已早于当前逻辑日期，可由业务层决定是否调整 status

## 15.3 remove
删除订阅时：

- MVP 可直接从 store 中物理移除
- 不强制软删除
- 删除成功后需更新 store `updatedAt`

## 15.4 settings update
更新设置时：

- 只允许 patch 更新
- 保留未变更字段
- 写入前补齐默认值
- 非法值回退默认值

---

## 16. 校验与清洗策略

## 16.1 读取时校验
读取 store 后至少校验：

- 根结构是否为对象
- `version` 是否存在
- `items` 是否为数组
- `settings` 是否为对象

## 16.2 单条 Subscription 基础校验
建议最少校验：
- `id` 为非空字符串
- `name` 为非空字符串
- `price` 为 number
- `currency` 为允许值
- `billingCycle` 为允许值
- `startDate` 为允许格式
- `status` 为允许值

非法项处理建议：
- 过滤掉明显损坏项
- 不要让一条坏数据拖垮整个列表

## 16.3 settings 校验
- 非法枚举值回退默认值
- 缺字段补默认值
- 空对象则整体回退默认设置

---

## 17. 错误恢复策略

## 17.1 JSON 解析失败
当 `JSON.parse` 失败时：

- 回退默认 store
- 不中断页面渲染
- 可以在开发环境打印 warning

## 17.2 store 结构异常
如果读取到的 store 结构异常：

- 回退默认值
- 必要时重建存储内容

## 17.3 部分数据损坏
如果只是数组中的某些项损坏：

- 过滤非法项
- 保留剩余可用项
- 更新 store 时自动清理坏数据

---

## 18. 版本与迁移策略

## 18.1 初始版本
MVP 初始版本统一为：

```txt
version = 1
```

## 18.2 需要迁移的场景
以下情况应触发迁移设计：
- Subscription 字段结构变化
- settings 字段结构变化
- 数据格式变化（例如日期格式变化）
- 存储介质变化（localStorage -> IndexedDB）

## 18.3 MVP 阶段迁移策略
MVP 阶段只要求：

- 预留 version 字段
- 读取时可做简单补默认值
- 暂不要求完整 migration pipeline

但文件命名和结构需为未来迁移留空间。

---

## 19. 统计与历史账单策略

## 19.1 统计页数据来源
统计页所需数据必须动态生成，来源于：
- 当前 subscriptions
- 当前 settings
- 当前时间范围

## 19.2 历史账单数据
MVP 阶段不要求单独落库存历史账单。

建议策略：
- 根据 `startDate`
- 根据 `billingCycle`
- 根据当前时间
- 动态推导若干条账单展示记录

## 19.3 原因
- 降低存储复杂度
- 避免历史账单与订阅字段不一致
- 先保证展示成立，再考虑未来精细化账单表

---

## 20. 推荐文件结构

```txt
src/
  lib/
    storage/
      storageKeys.ts
      storageUtils.ts
  features/
    subscriptions/
      types.ts
      services/
        subscriptionStorage.ts
      hooks/
        useSubscriptions.ts
        useSubscription.ts
        useCreateSubscription.ts
        useUpdateSubscription.ts
        useDeleteSubscription.ts
      utils/
        validators.ts
        billing.ts
    settings/
      types.ts
      services/
        settingsStorage.ts
      hooks/
        useSettings.ts
```

---

## 21. MVP 与后续升级边界

## 21.1 MVP 阶段必须完成
- localStorage 持久化
- subscriptions CRUD
- settings 存取
- 首页/详情/统计读取真实源数据
- 刷新不丢失

## 21.2 MVP 阶段不做
- 服务端同步
- 多端合并策略
- 云备份
- IndexedDB 重构
- 图标二进制缓存
- 完整 migration 系统

## 21.3 后续可扩展方向
- IndexedDB 存储升级
- 同步层抽象
- 远程 API 同步
- 图标缓存管理
- 复杂账单记录表
- 数据导入导出

---

## 22. 给 AI 的强约束总结

后续任何 AI 在阶段三、阶段四实现时，必须遵守：

1. 不允许页面直接操作 localStorage
2. 不允许更改固定 storage key 命名
3. 不允许裸存统计结果
4. 不允许派生数据进持久化层
5. 不允许混用 number / string id
6. 不允许随意改变日期格式
7. 不允许每页自己定义一套数据结构
8. 必须通过 types + services + hooks 分层实现
9. 必须保留 `version` 字段
10. 设置项必须有默认值和非法值回退策略

---

## 23. 结论
Renewly 的 MVP 数据存储方案，应以“轻量、稳定、可维护、可迁移”为核心原则。

当前最合适的方案不是复杂数据库，而是：

- 用 `localStorage` 快速跑通
- 用统一 key 管理
- 用对象式 store 包装数据
- 用 service 层封装持久化
- 用 hook 层给页面提供能力
- 只存源数据，不存派生数据
- 预留版本号，为未来迁移做准备

这套方案足够支撑 Renewly 当前五阶段执行计划，也能为后续升级提供平滑过渡空间。
