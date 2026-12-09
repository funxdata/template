# 整页模板样式需求：tpl-* 语义类与常用工具类缺失

- 目标仓库：`funxdata/stylesheet`（<https://github.com/funxdata/stylesheet/issues>）
- 提出方：`funxdata/template`（`/app`、`/material` 等整页模板预览）
- 状态：**已修复** —— stylesheet `1.2.5` 已实现 78 个 `tpl-*`、工具类与 `vg-*`；
  `funxdata/stylesheet` #30 / #31 / #32 均已 closed（completed）
- 验证：1.2.5 下重跑扫描，`tpl-*` 缺失为 0；浏览器 `/app`、`/project` 中
  `.tpl-page` 为 `display:flex`、`.tpl-grid` 为 `display:grid`、`.tpl-card` 有 1px 边框与 10px 圆角
- 说明：本文件是扫描总览，线上按类别拆成三条，正文见 `023` / `024` / `025`
- 参考版本：stylesheet `1.2.2` / `1.2.4`

## 现象

`template/*` 的整页模板在浏览器里 DOM 正常渲染，但没有任何布局样式：侧栏与主内容
纵向堆叠、页头/工具条/卡片/表格全部平铺。

浏览器实测（`/app`，stylesheet 1.2.4）：

| 选择器 | 计算样式 |
| --- | --- |
| `.tpl-app` | `display: block`，无 padding / border / radius / background |
| `.tpl-app-aside` | `display: block`，宽 1249px（占满整行） |
| `.tpl-app-main` | `display: block` |
| `.tpl-page` / `.tpl-page-header` | `display: block`，无内边距与分隔线 |

## 原因

`funxui.css` 里 **没有任何 `.tpl-*` 规则**（1.2.2 与 1.2.4 均为 0 个），
而 `template/*` 的 78 个非 chat 语义类都按 `tpl-*` 契约书写，例如：

- 骨架：`tpl-app`、`tpl-app-aside`、`tpl-app-main`、`tpl-shell`、`tpl-shell-aside`
- 页面：`tpl-page`、`tpl-page-header`、`tpl-page-toolbar`、`tpl-page-section`
- 卡片：`tpl-card`、`tpl-card-cover`、`tpl-card-body`、`tpl-card-tools`、`tpl-grid`
- 表单：`tpl-input`、`tpl-form-row`、`tpl-field`、`tpl-upload-row`
- 设置：`tpl-setting-list`、`tpl-setting-item`、`tpl-setting-actions`
- 列表/表：`tpl-list-page`、`tpl-table`、`tpl-table-set`
- 导航：`tpl-aside-item`、`tpl-breadcrumbs`、`tpl-tabs`、`tpl-menus`

对比：`funxchat.css` 已经为 `tpl-chat-*` 提供完整样式，所以 `/chat` 正常，
其它整页模板全部缺样式。

包内其实已有旧版布局类，只是命名不同（`funxui.css` 中各命中 1 处）：

| 旧布局类 | 对应的新语义 |
| --- | --- |
| `.vg-asides` | `tpl-app-aside` / `tpl-aside-*` |
| `.vg-mains` / `.vg-main-doc` | `tpl-app-main` / `tpl-page` |
| `.vg-headers-doc` | `tpl-page-header` |
| `.vg-card` / `.vg-tables` | `tpl-card` / `tpl-table` |

已确认没有其它样式包可兜底：`stylesheet/1.2.4` 下的 `funxadmin.css`、`funxpro.css`、
`funxtpl.css`、`funxlayout.css`、`funxapp.css` 均为 404。

此外，整页模板依赖的部分工具类也不在 `funxui.css` 中：

- 缺失：`flex`、`flex-col`、`items-center`、`justify-between`、`justify-center`、
  `p-3`、`text-sm`、`font-medium`、`text-muted-foreground`、`gap-1`、`w-100%`、`h-100%`
- 已存在：`gap-2`、`gap-10`、`p-4`、`bg-gray-50`、`overflow-y`、`flex1`

## 第二轮全量扫描（2026-12-09）

扫描方法：从 `comps/`、`element/`、`template/`、`src/`、`docs/` 的 `class="…"`、
`className = "…"`、`classList.*("…")` 提取项目实际使用的类，与 `funxui` / `funxchat` /
`funxdocs` / `funxmark` 1.2.4 及 `ic.css` 0.1.0 的已定义类做差集。

- 项目使用类：524
- 样式包已定义类：2807
- 差集：147 → 剔除 `index.html` 内联定义的 25 个（`preview-*`、`doc-nav` 等）后 **131**

| 类别 | 数量 | 说明 |
| --- | --- | --- |
| `tpl-*` 语义类 | 78 | 整页模板骨架/页面/卡片/表单/设置/表格/导航，样式包完全未实现 |
| `vg-*` 组件类 | 11 | 组件模板仍在用的旧类，样式包未定义（见下） |
| 工具类 | 4 + 9 | 差集命中的 4 个：`gap-3`、`h-100%`、`space-y-1`、`w-100%`；另有 9 个只在 `funxchat.css` 定义、整页模板只引 `funxui.css` 因而同样缺失：`flex`、`flex-col`、`items-center`、`justify-between`、`p-3`、`text-sm`、`font-medium`、`text-muted-foreground`、`gap-1` |
| 状态类 | 11 | `is-assistant`、`is-user`、`is-end`、`is-collapsed`、`select_title`、`select-content`、`state`、`todo`、`value-text`、`value-text-scrollbar`、`hover-bg` |
| 旧项目残留类 | 17 | 见下，建议本项目清理而不是进样式包 |
| 仅旧演示代码 | 10 | 只被 `src/route|views|data` 使用，不影响发布模板 |

`vg-*` 缺失明细与来源：

| 类 | 来源 |
| --- | --- |
| `vg-menus` | `comps/navigation/menus/tpl.ts`、`src/hydrate.ts` |
| `vg-rate` / `vg-rate-item` / `vg-rate-text` | `element/rate/index.ts`、`docs/ele/rate.md`、`src/hydrate.ts` |
| `vg-statistic` | `comps/data-display/statistic/tpl.ts` |
| `vg-input-group` | `comps/feedback/dialog/extra.ts` |
| `vg-drawers-module` / `vg-drawers-module-title` | `comps/forms/form/tpl.ts` |
| `vg-img` | `src/imgpreview.ts`（旧演示脚本） |
| `vg-aside-chatgpt-header` / `vg-aside-chatgpt-footer` | `comps/chat/legacy/asides.ts`（旧兼容模板） |

旧项目残留类（建议本项目清理或改用新契约）：

`addproject-container`、`images-folder`、`pages-project-addproject`（card）、`files-box`
（chat/input）、`tables-set`、`team-manage-namestext`（table）、`item-footer`（form）、
`manage-setting-content`（page）、`half`（rate）、`state` / `todo`（module）、
`pages-chatgpt-screen-*`（chat/legacy）、`chat-aside-logo`（chat/legacy）。

仅旧演示代码使用的类（`src/route`、`src/views`、`src/data`，不进入 JSR 包，可忽略或随旧代码删除）：

`btn`、`icon-btn`、`chat-input-actions`、`chat-message-box`、`chat-message-box-input`、
`fill-slate-900`、`index`、`main-containers`、`overflow-limit`、`send-btn`。

> 注：`icon-btn` 是旧代码里的文字按钮类，不是图标字体类，与 icons 包无关。

### 完整 `tpl-*` 清单（78 个）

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

## 提交方式

目标仓库是 **`funxdata/stylesheet`**（单数）；`funxdata/stylesheets` 不存在（404）。

```bash
# 已安装并登录 gh 时
gh issue create --repo funxdata/stylesheet \
  --title "整页模板 tpl-* 语义类与工具类缺失（扫描 131 个）" \
  --body-file issues/022-page-template-styles.md
```

无 `gh` 时可以走网页：<https://github.com/funxdata/stylesheet/issues/new>，
标题用上面的文案，正文粘贴本文件内容。

## 建议

1. 参考 `funxchat.css` 的组织方式，为整页模板补充 `tpl-*` 语义类（至少上面列出的骨架、
   页面、卡片、表单、设置、表格、导航七组）；
2. 或明确「整页模板样式由另一个包提供」并在 README 说明包名与引入方式，
   便于 `@funxdata/template` 的预览页按需引入；
3. 工具类按模板实际使用补齐（flex / 间距 / 字号 / 文字色 / 宽高百分比），
   避免业务侧同时引两套工具类。

## 验收

- 引入 `funxui.css`（或文档指定的包）后，`/app`、`/material`、`/project`、`/workspace`、
  `/setting`、`/dashboard`、`/list`、`/form`、`/detail`、`/result`、`/exception`
  能呈现侧栏 + 主内容的分栏布局；
- 卡片、表格、设置列表具备边框、内边距与间距，不再是纯文本堆叠。
