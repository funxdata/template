# 整页模板 `tpl-*` 语义类缺失（78 个）

- 线上 issue：<https://github.com/funxdata/stylesheet/issues/30>
- 状态：**已修复**（stylesheet `1.2.5` 已实现全部 78 个 `tpl-*`，issue 已 closed）
- 提出方：`funxdata/template`（`/app`、`/material`、`/workspace` 等整页模板预览）
- 参考版本：stylesheet `1.2.4`（1.2.2 与 1.2.4 情况一致）
- 关联：本次样式缺失扫描共 3 条，本条目为「语义类」，另见「工具类」与「`vg-*` 组件类」两条

## 现象

`template/*` 的整页模板在浏览器里 DOM 正常渲染，但没有任何布局样式：侧栏与主内容
纵向堆叠，页头、工具条、卡片、表格全部平铺。

浏览器实测（`/app`，stylesheet 1.2.4）：

| 选择器 | 计算样式 |
| --- | --- |
| `.tpl-app` | `display: block`，无 padding / border / radius / background |
| `.tpl-app-aside` | `display: block`，宽 1249px（占满整行） |
| `.tpl-app-main` | `display: block` |
| `.tpl-page` / `.tpl-page-header` | `display: block`，无内边距与分隔线 |

## 证据

- `funxui.css` 中 **没有任何 `.tpl-*` 规则**（1.2.2 与 1.2.4 均为 0 个）。
- 对比：`funxchat.css` 已完整实现 `tpl-chat-*`，所以 `/chat` 正常，其它整页模板全部缺样式。
- 包内其实已有旧版布局类，只是命名不同（`funxui.css` 中各命中 1 处）：

| 旧布局类 | 对应的新语义 |
| --- | --- |
| `.vg-asides` | `tpl-app-aside` / `tpl-aside-*` |
| `.vg-mains` / `.vg-main-doc` | `tpl-app-main` / `tpl-page` |
| `.vg-headers-doc` | `tpl-page-header` |
| `.vg-card` / `.vg-tables` | `tpl-card` / `tpl-table` |

- 已确认没有其它样式包兜底：`stylesheet/1.2.4` 下的 `funxadmin.css`、`funxpro.css`、
  `funxtpl.css`、`funxlayout.css`、`funxapp.css` 均为 404。

## 缺失清单（78 个）

```text
tpl-add-card tpl-add-card-icon tpl-add-card-text tpl-app tpl-app-aside tpl-app-main
tpl-aside-footer tpl-aside-item tpl-aside-item-icon tpl-aside-item-title tpl-aside-logo
tpl-aside-menus tpl-breadcrumbs tpl-breadcrumbs-current tpl-breadcrumbs-sep tpl-card
tpl-card-avatar tpl-card-body tpl-card-cover tpl-card-fileicon tpl-card-main tpl-card-meta
tpl-card-name tpl-card-placeholder tpl-card-tools tpl-card-tools-bottom tpl-empty
tpl-empty-desc tpl-empty-icon tpl-empty-title tpl-form-row tpl-grid tpl-input
tpl-input-label tpl-input-row tpl-page tpl-page-actions tpl-page-body tpl-page-header
tpl-page-heading tpl-page-section tpl-page-section-extra tpl-page-section-header
tpl-page-section-title tpl-page-subtitle tpl-page-title tpl-page-toolbar tpl-search
tpl-search-icon tpl-setting-actions tpl-setting-avatar tpl-setting-desc tpl-setting-file
tpl-setting-input tpl-setting-item tpl-setting-list tpl-setting-main tpl-setting-title
tpl-shell tpl-shell-aside tpl-shell-header tpl-shell-main tpl-shell-panel tpl-tabs
tpl-tabs-block tpl-tabs-item tpl-thread tpl-thread-bubble tpl-thread-composer
tpl-thread-composer-actions tpl-thread-composer-box tpl-thread-composer-input
tpl-thread-message tpl-thread-meta tpl-thread-scroll tpl-thread-stack tpl-thread-welcome
tpl-toolbar-right
```

分组：骨架（`tpl-app*`、`tpl-shell*`）、页面（`tpl-page*`）、卡片与网格（`tpl-card*`、
`tpl-grid`）、表单（`tpl-input*`、`tpl-form-row`、`tpl-search*`）、设置（`tpl-setting*`）、
标签页（`tpl-tabs*`）、面包屑（`tpl-breadcrumbs*`）、空状态（`tpl-empty*`）、
线程（`tpl-thread*`）。

## 影响

`/app`、`/material`、`/project`、`/workspace`、`/setting`、`/dashboard`、`/list`、
`/form`、`/detail`、`/result`、`/exception` 均无法呈现设计稿的布局，页头/工具条/卡片/
表格没有边框、间距与层级。

## 建议

1. 参考 `funxchat.css` 的组织方式，为整页模板补齐 `tpl-*`（至少上面七组：骨架、页面、
   卡片、表单、设置、表格、导航）；
2. 或在 README 中明确「整页模板样式由另一个包提供」，写清包名与引入方式；
3. 建议在 `funxui.css` 中把旧 `vg-*` 与新 `tpl-*` 的对应关系写成注释或映射，
   方便模板与样式两边同步。

## 验收

- 引入 `funxui.css`（或文档指定的包）后，`/app`、`/material` 等页面能呈现侧栏 + 主内容分栏；
- 卡片、表格、设置列表具备边框、内边距与间距，不再是纯文本堆叠；
- 上面 78 个类在 `funxui.css` 中均有对应规则。
