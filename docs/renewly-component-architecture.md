# Renewly 组件架构说明

## 1. 文档目的
本文档用于约束 Renewly 项目的前端目录组织、组件分层、状态边界、样式 token 管理方式与页面拼装策略，保证后续 AI 在持续生成代码时不会出现：
- 组件职责混乱
- 页面重复造轮子
- 样式散落
- 状态与 UI 强耦合
- 页面越来越难维护

---

## 2. 架构原则

Renewly 项目第一阶段遵循以下原则：

1. **先搭基础壳子，再做页面**
2. **先沉淀通用组件，再拼业务页面**
3. **视觉样式必须 token 化**
4. **页面只负责组装，不负责定义一套新风格**
5. **本地数据先跑通，不急着引入复杂全局状态方案**
6. **组件命名直接、明确，避免抽象过度**
7. **所有移动端布局优先，桌面仅做居中预览适配**

---

## 3. 推荐目录结构

```txt
src/
  app/
    router.tsx
    providers.tsx
  pages/
    home/
      index.tsx
    subscription-detail/
      index.tsx
    subscription-form/
      index.tsx
    subscription-library/
      index.tsx
    stats/
      index.tsx
    settings/
      index.tsx
  components/
    layout/
    navigation/
    cards/
    forms/
    charts/
    sheets/
    feedback/
    common/
  features/
    subscriptions/
      components/
      hooks/
      services/
      utils/
      types.ts
    settings/
      components/
      hooks/
      services/
      types.ts
    stats/
      components/
      hooks/
      utils/
      types.ts
  lib/
    storage/
    date/
    currency/
    chart/
    utils/
  styles/
    globals.css
    tokens.css
  mocks/
    subscriptions.ts
    settings.ts
    stats.ts
  types/
    index.ts
```

说明：
- `pages` 只负责页面拼装
- `components` 放跨 feature 复用组件
- `features` 放业务内聚模块
- `lib` 放基础工具和通用服务
- `styles` 放 token 和全局样式
- `mocks` 放首期 mock 数据

---

## 4. 页面层与组件层边界

## 4.1 页面层（pages）
页面层职责：
- 组织页面区块
- 调用 hooks 和 services
- 处理页面级路由参数
- 组合通用组件和 feature 组件

页面层不应该：
- 写大量重复样式
- 直接持有复杂业务计算逻辑
- 定义一堆不可复用 JSX 子结构
- 在页面里到处写颜色/圆角/边框硬编码

## 4.2 通用组件层（components）
通用组件职责：
- 承载统一视觉规范
- 封装基础布局与交互外壳
- 允许 props 驱动差异，不允许风格漂移

## 4.3 业务模块层（features）
业务模块职责：
- 按领域组织 hooks、service、转换逻辑
- 维护订阅、设置、统计相关数据结构与行为
- 给页面提供干净的调用接口

---

## 5. 必须先沉淀的基础组件

以下组件建议优先实现，否则后续页面容易失控。

## 5.1 布局类组件

### `PageShell`
职责：
- 统一页面背景
- 统一内容最大宽度
- 统一左右边距
- 统一 Safe Area
- 支持是否显示底部导航

建议 props：
```ts
type PageShellProps = {
  children: React.ReactNode
  background?: "home" | "stats" | "settings" | "neutral"
  withTabBar?: boolean
  className?: string
}
```

### `MobileHeader`
职责：
- 统一顶部标题区
- 支持左按钮、右按钮、标题、副标题

建议 props：
```ts
type MobileHeaderProps = {
  title?: string
  subtitle?: string
  leftAction?: React.ReactNode
  rightAction?: React.ReactNode
  centered?: boolean
}
```

### `BottomTabBar`
职责：
- 首页 / 统计 / 设置底部导航
- 管理激活态视觉

---

## 5.2 通用展示组件

### `IconButton`
统一返回、编辑、删除、确认、加号等按钮样式。

### `HeroIcon`
用于详情页、编辑页顶部大图标展示。

### `SectionCard`
统一白色大圆角卡片容器。

### `InfoRow`
用于详情页和表单页中的左右信息展示。

### `SubscriptionListItem`
用于首页列表、详情页账单历史列表的项展示。

建议 props：
```ts
type SubscriptionListItemProps = {
  icon: string
  name: string
  subtitle?: string
  priceText: string
  metaText?: string
  onClick?: () => void
}
```

### `SummaryBannerCard`
首页顶部汇总大卡。

### `MetricPill`
用于汇总卡底部的小摘要条。

---

## 5.3 表单类组件

### `FormSection`
组织一组字段卡片。

### `FormRow`
最关键表单组件。必须统一样式。

建议 props：
```ts
type FormRowProps = {
  label: string
  value?: React.ReactNode
  placeholder?: string
  onClick?: () => void
  leading?: React.ReactNode
  trailing?: React.ReactNode
  multiline?: boolean
  danger?: boolean
}
```

### `PriceInputRow`
用于价格输入，封装货币符号与数值输入体验。

### `DatePickerRow`
用于开始时间/结束时间。

### `SelectRow`
用于分类、周期、提醒等选择项。

### `TextAreaRow`
用于描述输入。

---

## 5.4 弹层类组件

### `BaseSheet`
统一底部弹层容器，后续所有 sheet 基于它扩展。

### `CurrencySelectorSheet`
货币选择。

### `IconSourceSheet`
图标来源选择：
- 从 AppStore 获取
- 选择预置图标
- 从相册选择

### `PresetIconSheet`
预置图标选择。

### `CategorySelectorSheet`
分类选择。

### `BillingCycleSheet`
周期选择。

### `ReminderSelectorSheet`
提醒选择。

---

## 5.5 图表组件

### `StatDonutChart`
统计页环形图。

### `StatCategoryBreakdown`
分类明细列表。

### `StatBarChart`
统计页柱状图。

### `TimeRangeSegmentedControl`
本月 / 本年 / 全部 切换。

---

## 5.6 反馈类组件

### `EmptyState`
空数据占位。

### `ConfirmDialog`
删除确认等操作。

### `ToastBridge`
全局轻提示封装。

---

## 6. 业务模块拆分建议

## 6.1 subscriptions 模块
建议包含：

### types
```ts
type Subscription = { ... }
type BillingRecord = { ... }
```

### services
- `subscriptionStorage.ts`
  - getAll
  - getById
  - create
  - update
  - remove

- `subscriptionMapper.ts`
  - 表单数据转实体
  - 实体转详情展示数据

### hooks
- `useSubscriptions()`
- `useSubscription(id)`
- `useCreateSubscription()`
- `useUpdateSubscription()`
- `useDeleteSubscription()`

### utils
- `computeNextBillingDate`
- `buildBillingLabel`
- `buildBillingHistory`
- `sortSubscriptions`

---

## 6.2 settings 模块
建议包含：

### types
```ts
type AppSettings = {
  primaryCurrency: CurrencyCode
  themeMode: "light" | "dark" | "system"
  language: "system" | "zh-CN" | "en-US"
  homeSort: "amount-desc" | "next-billing-asc" | "name-asc"
  revenueCatId?: string
}
```

### services
- `settingsStorage.ts`

### hooks
- `useSettings()`
- `useThemeMode()`
- `usePrimaryCurrency()`

---

## 6.3 stats 模块
建议包含：

### utils
- `buildMonthlyEstimate`
- `buildYearlySummary`
- `groupSubscriptionsByCategory`
- `buildBarChartSeries`
- `buildDonutSeries`

### hooks
- `useStats(timeRange)`

---

## 7. 数据流建议

MVP 阶段建议采用轻量数据流：

1. 页面通过 feature hooks 获取数据
2. hooks 调用 storage service
3. service 读写 localStorage / IndexedDB
4. utils 负责计算和转换
5. components 只渲染，不做复杂计算

### 正确示例
- 页面：拿到订阅列表并渲染
- hook：封装读取和刷新
- utils：负责排序和统计计算
- component：只根据 props 画 UI

### 错误示例
- 在页面 JSX 内直接写一堆统计逻辑
- 在列表组件里直接访问 localStorage
- 在表单组件里决定页面跳转
- 在每页重复定义同一排序逻辑

---

## 8. 样式管理策略

## 8.1 Token 必须集中管理
建议在 `styles/tokens.css` 中定义：
- 页面背景
- 卡片背景
- 文字颜色
- 边框颜色
- 强调色
- 圆角
- 阴影
- 间距变量

示例：
```css
:root {
  --page-padding-x: 20px;
  --radius-card: 28px;
  --radius-row: 22px;
  --color-page-home: #f4f7f2;
  --color-page-stats: #f4f3fb;
  --color-page-settings: #eef6f8;
  --color-text-primary: #0b1730;
  --color-text-secondary: #7b8494;
  --color-border-soft: #e9ebf0;
}
```

## 8.2 Tailwind 使用原则
- 允许使用 Tailwind 原子类
- 但对重复样式要封装为组件或类
- 不要在十几个地方重复写同一串 className

## 8.3 shadcn 使用原则
- 作为底层交互能力，不作为最终视觉表现
- 所有 Button / Input / Sheet / Tabs 都需要重做样式适配

---

## 9. 路由与页面拼装建议

## 9.1 首页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `SummaryBannerCard`
- `SubscriptionList`
- `BottomTabBar`

## 9.2 新增库页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `CategoryTabs`
- `SearchInput`
- `PresetProductList`

## 9.3 编辑/新增表单页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `HeroIcon`
- `FormSection`
- `FormRow`
- `CurrencySelectorSheet`
- `IconSourceSheet`

## 9.4 详情页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `HeroIcon`
- `SectionCard`
- `InfoRow`
- `BillingHistoryList`

## 9.5 统计页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `TimeRangeSegmentedControl`
- `SectionCard`
- `StatDonutChart`
- `StatCategoryBreakdown`
- `StatBarChart`
- `BottomTabBar`

## 9.6 设置页
由以下组件拼装：
- `PageShell`
- `MobileHeader`
- `SettingsList`
- `SettingListItem`
- `CurrencySelectorSheet`
- `BottomTabBar`

---

## 10. 状态设计建议

## 10.1 页面状态
每个页面至少考虑：
- loading
- empty
- normal
- error（可弱化）

## 10.2 表单状态
- 初始值
- 编辑态
- 已修改未保存
- 提交中
- 校验失败

## 10.3 统计状态
- 无数据
- 少量数据
- 多分类数据
- 时间切换中

---

## 11. Mock 数据策略

建议先准备：
- 8~12 条订阅数据
- 5 个币种
- 8 个分类
- 2~3 套统计数据
- 若干预置产品库项目（Spotify、iCloud、Linear、HBO、Disney+、YouTube 等）

Mock 数据目的：
- 优先驱动 UI 还原
- 让列表和统计页更像真实产品
- 避免一开始因为空数据看不出问题

---

## 12. 图表技术建议

考虑到项目是 mobile web：
- 图表要轻量
- 优先 SVG 或轻量图表库
- 不要引入过重依赖

要求：
- 环图支持中心文案
- 柱状图支持高亮选中柱
- 图表颜色必须走 token

---

## 13. AI 协作约束
后续使用 AI 继续开发时，建议严格按以下顺序发任务：

1. 先建立 token 与基础布局组件
2. 先做首页静态还原
3. 再做详情/编辑/新增
4. 再做统计与设置
5. 最后补本地存储与交互

每次给 AI 的任务要明确：
- 本次只能修改哪些文件
- 必须复用哪些组件
- 不允许引入哪些新依赖
- 风格必须遵循 UI 规范

---

## 14. 首批建议落地文件

建议优先创建这些文件：

```txt
src/styles/tokens.css
src/styles/globals.css
src/components/layout/PageShell.tsx
src/components/layout/MobileHeader.tsx
src/components/navigation/BottomTabBar.tsx
src/components/cards/SummaryBannerCard.tsx
src/components/cards/SectionCard.tsx
src/components/common/IconButton.tsx
src/components/forms/FormRow.tsx
src/components/sheets/BaseSheet.tsx
src/components/charts/StatDonutChart.tsx
src/components/charts/StatBarChart.tsx
src/features/subscriptions/services/subscriptionStorage.ts
src/features/settings/services/settingsStorage.ts
```

---

## 15. 验收标准

### 架构验收
- 页面没有大面积重复结构
- 通用 UI 已沉淀成组件
- 样式 token 已统一
- 业务逻辑在 feature 中集中
- 页面层职责清晰

### 可维护性验收
- 任意新增一个表单字段，不需要改 5 个地方
- 任意新增一个设置项，不需要重写一套 list row
- 任意新增一个统计时间维度，不需要重写图表骨架

### AI 持续协作验收
- 后续继续生成代码时，有明确复用入口
- 不会因为多轮生成导致风格越来越散
- 新页面可以沿用既有壳子和 token 快速扩展
