# 样式来源与 class 契约

本文件说明 template 使用的 class 由哪里提供，以及页面结构与组件模板的对应关系。

本库不维护 CSS，也不提供样式注入函数。所有样式统一由
[`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提供。

---

## 1. 样式来源

| 层 | 前缀 | 来源 |
| --- | --- | --- |
| 主题 token | `--primary` 等 | `funxdata/stylesheet` |
| 字号 token | `--font-size-*` | `funxdata/stylesheet` |
| 页面骨架 | `tpl-*` | `funxdata/stylesheet` |
| 控件 | `vg-*`、`btn-*` | `funxdata/stylesheet` 的控件产物 |
| 原子类 | `row`、`rowcolumn`、`flex1`、`prow-*`、`pcol-*` | 同上 |
| 图标 | `vg-icon icon-*` | `funxdata/stylesheet` 的 icons 产物 |

约束：

- **template 只输出 class**，不写颜色值、不写内联样式。
- **本库不新增 `styles/` 目录**，也不提供 `bindTemplateStyles()`。
- 新增或调整 `tpl-*` 类时，到 stylesheet 仓库提交 issue/PR，并同步本文件的 class 映射。
- **不引入动画**：template 基线不使用 transition / animation / transform 位移，
  详见 [`layout.md`](./layout.md)。

---

## 2. 样式引用

业务项目直接引用 stylesheet 的发布产物（版本以 stylesheet 仓库 `dytes.json` 为准）：

```html
<!-- 基础 UI 组件（整页模板只需这一个） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.6/funxui.css">
<!-- chat 模板专用（仅调试/渲染 chat 模板时引入，提供 tpl-thread-* / tpl-chat-*） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.6/funxchat.css">
<!-- 文档站专用（业务项目不要引入） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/stylesheet/1.2.6/funxdocs.css">
<!-- 图标字体（独立 icons 包；0.1.1 的 ic.css 以 application/octet-stream 返回，暂用 0.1.0） -->
<link rel="stylesheet" href="https://packages.funxdata.com/webs/icons/0.1.0/ic.css">
```

业务项目只用 `funxui.css`；文档站再加 `funxdocs.css`；调试或渲染 chat 模板时再加
`funxchat.css`。图标类使用 `icon-*` 前缀，配合 `vg-icon` 使用。

`tpl-*` 结构样式随 stylesheet 一起发布。发现缺失类、token、间距或响应式问题时，
请到 [funxdata/stylesheet/issues](https://github.com/funxdata/stylesheet/issues) 提交，
不在本库修改 CSS。

---

## 3. 页面结构与 project 的对应关系

| template 文件 | 对应 project 页面 | 复用的结构 |
| --- | --- | --- |
| `template/app/index.ts` | `init_ui/app.html` | 左侧栏 + 右侧主内容 |
| `template/material/index.ts` | `material_ui` | 页头、搜索、类型标签、素材卡片网格、分页、空状态 |
| `template/project/index.ts` | `workspace_ui` 所有项目 | 页头、搜索、归档筛选、新建卡、项目卡片网格 |
| `template/workspace/index.ts` | `workspace_ui` 工作区 | 页头、文件/设置标签、面包屑、新建按钮、设计文件卡片 |
| `template/setting/index.ts` | `setting_ui`、`init_ui`、`workspace_ui` 设置页 | 页头、标签页、设置列表、设计软件分组 |
| `template/docs/index.ts` | 模板文档页 | 页头、说明区块、设置列表样式的文档条目 |
| `template/chat/index.ts` | `chat_ui` | 侧栏 + 消息区 + 输入区（沿用原 chat 组件） |
| `template/skills/index.ts` | skills 规范列表 | 页头 + 手风琴 + Markdown 编辑模块 |
| `template/taskflows/index.ts` | taskflows 任务流编辑 | 页头（添加步骤/保存/运行）+ 画布（节点/连线）+ 节点配置（插件/方法/AI 一排 + 参数说明单独一行） |

### 组件清单

| 文件 | 模板名 | 主要类 |
| --- | --- | --- |
| `comps/layout/page/tpl.ts` | `tpl_page_header` | `tpl-page-header`、`tpl-page-title`、`tpl-page-actions` |
| | `tpl_page_toolbar` | `tpl-page-toolbar`、`tpl-toolbar-right` |
| | `tpl_section_header` | `tpl-page-section-header` |
| | `tpl_page_empty` | `tpl-empty` |
| | `tpl_setting_list` / `tpl_setting_item` | `tpl-setting-list`、`tpl-setting-item` |
| `comps/navigation/nav/tpl.ts` | `tpl_app_aside` | `tpl-app-aside`、`tpl-aside-item` |
| | `tpl_tabs` | `tpl-tabs`、`tpl-tabs-item` |
| | `tpl_breadcrumbs` | `tpl-breadcrumbs` |
| `comps/data-display/card/tpl.ts` | `tpl_media_card` | `tpl-card`、`tpl-card-cover`、`tpl-card-tools`；`size` → `tpl-card--compact` / `tpl-card--lg` |
| | `tpl_project_card` / `tpl_design_card` | 同上 |
| | `tpl_media_grid` / `tpl_project_grid` / `tpl_design_grid` | `tpl-grid`；`size` → `tpl-grid--compact` / `tpl-grid--lg` |
| `comps/business/material.ts` | `tpl_material_card` | `tpl-card`、`material-card`；默认 `tpl-card--compact` |
| `comps/business/workspace.ts` | `tpl_workspace_design_card` | `tpl-card`、`workspace-design-card`；默认无尺寸类（md） |
| `comps/business/plugin.ts` | `tpl_plugin_card` | `tpl-card`、`plugin-card`、`tpl-card-installed-badge`；默认 `tpl-card--lg` |
| `comps/forms/form/tpl.ts` | `tpl_search` | `tpl-search` |
| | `tpl_input` / `tpl_form_row` / `tpl_upload_row` | `tpl-input`、`tpl-form-row` |
| `comps/forms/markdown-editor/tpl.ts` | `tpl_markdown_editor` | `tpl-tabs`、`vg-textarea`、`markdown-body` |
| `comps/layout/shell/tpl.ts` | `tpl_shell` / `tpl_thread` / `tpl_thread_message` | `tpl-shell*`、`tpl-thread*` |
| `comps/feedback/dialog/extra.ts` | `tpl_dialog_alert` / `tpl_dialog_confirm` / `tpl_dialog_form` | `vg-dialog-*` |

> `tpl-*`、`vg-*` 与图标都由 `funxdata/stylesheet` 统一发布；template 只消费 class，不复制 CSS。

---

## 4. 接入一个新项目

1. 在 `deno.json` 增加：

```json
{
  "imports": {
    "@funxdata/template": "jsr:@funxdata/template@^0.1.15",
    "@funxdata/template/uicomps": "jsr:@funxdata/template@^0.1.15/uicomps",
    "@funxdata/template/uitpl": "jsr:@funxdata/template@^0.1.15/uitpl"
  }
}
```

2. 从 `funxdata/stylesheet` 引用发布产物（`funxui.css`；文档站再加 `funxdocs.css`，
   chat 模板再加 `funxchat.css`；图标用 `icons` 的 `ic.css`）。
3. 注册模板：

```ts
import { registerTemplates } from "./templates.ts"; // 或者业务侧维护注册表
```

4. 用 `app_tpl` 渲染应用壳，`pageData` 按 `types/page.ts` 的字段组织。
5. 页面事件统一走 `data-action` + 事件委托，避免模板里内联脚本。

---

## 5. 版本对应

| 发布物 | 版本来源 | 更新要求 |
| --- | --- | --- |
| `@funxdata/template` | `template/deno.json` | 新增模板/导出时升 minor |
| `funxdata/stylesheet` | stylesheet 仓库 | 样式变更在 stylesheet 仓库提交并发布 |

线上加载顺序建议：`funxui.css` → `funxchat.css`（如需）→ `funxdocs.css`（文档站）→
`icons` 的 `ic.css`，保证基础控件样式先加载，再叠加模板与文档布局。

---

## 6. 禁止用 `.replace` 渲染模板

模板字符串包含 `<%= ... %>` / `<%~ ... %>` / `<% ... %>` 语法，必须交给
`@funxdata/pages` 的 `Tpl` 编译执行：

```ts
const html = tpl.renderString(tpl_dialog_alert, { title, message });
// 或
const html = await tpl.renderStringAsync(app_tpl, pageData);
```

禁止用 `String.replace` 替换占位符：

```ts
// 反例
dialog_alert_tpl
  .replace("<%=it.title%>", title)
  .replace("<%=it.message%>", message);
```

原因：

- `String.replace` 的替换串里 `$&`、`$'`、`` $` `` 有特殊含义，用户内容可能被误解析；
- 不会做 HTML 转义，`<%=` 的转义语义丢失；
- 模板格式一变化（空格、单双引号、`<%~`）替换就失效，且不会报错；
- 条件、循环、`include` 等语法完全无法执行。

需要局部 HTML 时，用 `include` 或插槽：

```ts
tpl.renderString(tpl_page, {
  slots: { body: { html: renderedContent } },
});
```

新增/迁移代码时，把这条约束和 [`migration.md`](../template/migration.md)
一起检查。
