# 整页模板工具类缺失（flex / 间距 / 字号 / 文字色 / 宽高百分比）

- 线上 issue：<https://github.com/funxdata/stylesheet/issues/31>
- 状态：**已修复**（`1.2.5` 在 `styles/base/layout-utilities.scss` 补齐工具类，`w-100\%`/`h-100\%` 已转义，issue 已 closed）
- 提出方：`funxdata/template`（整页模板与组件模板）
- 参考版本：stylesheet `1.2.4`
- 关联：本次样式缺失扫描共 3 条，本条目为「工具类」，另见「`tpl-*` 语义类」与「`vg-*` 组件类」两条

## 现象

整页模板（`template/*`）与大量组件模板（`comps/*`）依赖一组 Tailwind 风格的
基础工具类，但 `funxui.css` 中并没有这些规则，导致布局完全不生效。

浏览器与 CSS 实测（stylesheet 1.2.4）：

| 类 | funxui | funxchat | funxdocs | funxmark |
| --- | --- | --- | --- | --- |
| `flex` | 0 | 1 | 0 | 0 |
| `flex-col` | 0 | 1 | 0 | 0 |
| `items-center` | 0 | 1 | 0 | 0 |
| `justify-between` | 0 | 1 | 0 | 0 |
| `p-3` | 0 | 1 | 0 | 0 |
| `text-sm` | 0 | 1 | 0 | 0 |
| `font-medium` | 0 | 1 | 0 | 0 |
| `text-muted-foreground` | 0 | 1 | 0 | 0 |
| `gap-1` | 0 | 1 | 0 | 0 |
| `gap-3` | 0 | 0 | 0 | 0 |
| `space-y-1` | 0 | 0 | 0 | 0 |
| `w-100%` | 0 | 0 | 0 | 0 |
| `h-100%` | 0 | 0 | 0 | 0 |

即：

- `flex` / `flex-col` / `items-center` / `justify-between` / `p-3` / `text-sm` /
  `font-medium` / `text-muted-foreground` / `gap-1` 只在 `funxchat.css` 中定义，
  而整页模板只引 `funxui.css` → 全部缺失；
- `gap-3` / `space-y-1` / `w-100%` / `h-100%` 任何包都没有定义。

已存在的参照：`gap-2`、`gap-10`、`p-4`、`bg-gray-50`、`overflow-y`、`flex1`。

## 影响

- 整页模板：`/app`、`/material`、`/project`、`/workspace`、`/setting`、`/dashboard`、
  `/list`、`/form`、`/detail`、`/result`、`/exception`；
- 组件模板：`comps/data-display/card`、`table`、`statistic`、`forms/form`、`layout/page`、
  `navigation/menus`、`chat` 等大量使用这些工具类；
- 没有 `flex` / `items-center` / `gap-*` 时，卡片、工具条、列表完全失去横向布局。

## 建议

1. 把基础工具类（display / flex / 对齐 / 间距 / 字号 / 文字色 / 宽高百分比）放进
   `funxui.css`，作为所有模板的公共基础；
2. `funxchat.css` 只保留 chat 专属规则，不再承载通用工具类；
3. 若希望保持 `funxui.css` 体积，可提供独立的 `funxutilities.css`，并在 README
   说明整页模板需要同时引入；
4. `w-100%` / `h-100%` 这类带 `%` 的类名建议确认转义写法（`.w-100\%`）在各包中一致。

## 验收

- 引入 `funxui.css`（或文档指定的工具类包）后，`flex`、`flex-col`、`items-center`、
  `justify-between`、`p-3`、`text-sm`、`font-medium`、`text-muted-foreground`、`gap-1`、
  `gap-3`、`space-y-1`、`w-100%`、`h-100%` 均有对应规则；
- 整页模板不引 `funxchat.css` 也能正确布局。
