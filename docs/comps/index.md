# 组合组件模板

`comps/` 是由 element 和/或其他 comps 组合而成、具有明确布局或交互语义的可复用区块。
它负责把元素组织起来，但不负责整页数据编排。

依赖方向：`element ← comps ← template`，完整说明见
[`../guide/architecture.md`](../guide/architecture.md)。

组件全部是字符串模板，通过 `include("模板名", data)` 组合；被 include 的模板拿到的
data 就是它的 `it`。

## 模块文档

### Layout 布局

| 模块 | 文档 |
| --- | --- |
| page | [`page.md`](./page.md) |
| header | [`header.md`](./header.md) |
| footer | [`footer.md`](./footer.md) |
| main | [`main.md`](./main.md) |
| layout | [`layout.md`](./layout.md) |
| frame-manager | [`frame-manager.md`](./frame-manager.md) |
| module | [`module.md`](./module.md) |

### Navigation 导航

| 模块 | 文档 |
| --- | --- |
| nav | [`nav.md`](./nav.md) |
| menus | [`menus.md`](./menus.md) |
| pagination | [`pagination.md`](./pagination.md) |
| open-folder | [`open-folder.md`](./open-folder.md) |

### Data display 数据展示

| 模块 | 文档 |
| --- | --- |
| card | [`card.md`](./card.md) |
| material-card | [`material-card.md`](./material-card.md) |
| workspace-design-card | [`workspace-design-card.md`](./workspace-design-card.md) |
| plugin-card | [`plugin-card.md`](./plugin-card.md) |
| table | [`table.md`](./table.md) |
| statistic | [`statistic.md`](./statistic.md) |
| accordion | [`accordion.md`](./accordion.md) |

### Forms 表单

| 模块 | 文档 |
| --- | --- |
| form | [`form.md`](./form.md) |
| field | [`field.md`](./field.md) |
| dropdown | [`dropdown.md`](./dropdown.md) |
| select | [`select.md`](./select.md) |
| markdown-editor | [`markdown-editor.md`](./markdown-editor.md) |

### Feedback 反馈

| 模块 | 文档 |
| --- | --- |
| dialog | [`dialog.md`](./dialog.md) |
| drawer | [`drawer.md`](./drawer.md) |
| message | [`message.md`](./message.md) |
| state | [`state.md`](./state.md) |

### Chat 聊天

| 模块 | 文档 |
| --- | --- |
| chat | [`chat.md`](./chat.md) |
| chat-thread | [`chat-thread.md`](./chat-thread.md) |
| chat-thread-header | [`chat-thread-header.md`](./chat-thread-header.md) |
| chat-thread-list | [`chat-thread-list.md`](./chat-thread-list.md) |
| chat-thread-list-item | [`chat-thread-list-item.md`](./chat-thread-list-item.md) |
| chat-welcome | [`chat-welcome.md`](./chat-welcome.md) |
| chat-message | [`chat-message.md`](./chat-message.md) |
| chat-message-part | [`chat-message-part.md`](./chat-message-part.md) |
| chat-action-bar | [`chat-action-bar.md`](./chat-action-bar.md) |
| chat-branch-picker | [`chat-branch-picker.md`](./chat-branch-picker.md) |
| chat-attachment | [`chat-attachment.md`](./chat-attachment.md) |
| chat-edit-composer | [`chat-edit-composer.md`](./chat-edit-composer.md) |
| chat-error | [`chat-error.md`](./chat-error.md) |
| chat-loading | [`chat-loading.md`](./chat-loading.md) |
| chat-reasoning | [`chat-reasoning.md`](./chat-reasoning.md) |
| chat-tool-call | [`chat-tool-call.md`](./chat-tool-call.md) |
| chat-sources | [`chat-sources.md`](./chat-sources.md) |
| chat-composer | [`chat-composer.md`](./chat-composer.md) |
| chat-model-selector | [`chat-model-selector.md`](./chat-model-selector.md) |
| chat-suggestions | [`chat-suggestions.md`](./chat-suggestions.md) |
| chat-input | [`chat-input.md`](./chat-input.md) |
| chat-tools | [`chat-tools.md`](./chat-tools.md) |

### Utils 工具

| 模块 | 文档 |
| --- | --- |
| formate | [`formate.md`](./formate.md) |
| utils | [`utils.md`](./utils.md) |

---

---

## 1. comps 清单

以下组件由 element 和/或其他 comps 组合而成。

### 页面骨架（`comps/layout/page/tpl.ts`）

| 模板名 | 接收 | 说明 |
| --- | --- | --- |
| `tpl_action` | 单个 `PageAction` | 按钮或链接；有 `href` 渲染 `<a>`，否则 `<button>` |
| `tpl_page_header` | 页面数据 | 标题、副标题、右侧 `actions` |
| `tpl_page_toolbar` | 页面数据 | `search`、`filters`、`toolbarActions`、`pagination` |
| `tpl_section_header` | `{ title, extra? }` | 区块标题与右侧说明 |
| `tpl_page_empty` | `{ empty }` | 空状态（图标、标题、描述） |
| `tpl_setting_item` | 单个 `SettingItem` | 设置行：头像、标题、值、输入、按钮 |
| `tpl_setting_list` | `{ items, empty? }` | 设置列表，空时自动渲染空状态 |

### 导航（`comps/navigation/nav/tpl.ts`）

| 模板名 | 接收 | 说明 |
| --- | --- | --- |
| `tpl_app_aside` | `{ logo, home?, brand?, items, user? }` | 图标侧栏 |
| `tpl_tabs` | `{ items: TabItem[] }` | 有 `href` 为链接，否则为 `data-tab` 按钮 |
| `tpl_breadcrumbs` | `{ items: BreadcrumbItem[] }` | 最后一项为当前页 |

### 卡片（`comps/data-display/card/tpl.ts`）

| 模板名 | 接收 | 说明 |
| --- | --- | --- |
| `tpl_media_card` | 单个 `MediaCardItem` | 素材卡，右上角操作菜单 |
| `tpl_project_card` | 单个 `ProjectCardItem` | 整卡可点击 |
| `tpl_design_card` | 单个 `DesignFileItem` | 设计文件卡，悬停操作 |
| `tpl_add_card` | `{ key, title, icon?, size? }` | 虚线新建卡 |
| `tpl_media_grid` / `tpl_project_grid` / `tpl_design_grid` | `{ items, empty?, addCard?, size? }` | 网格 + 空状态 |

卡片与网格支持 `size?: "sm" | "md" | "lg"`：`sm` 输出 `tpl-card--compact` / `tpl-grid--compact`，
`md` 为默认，`lg` 输出 `tpl-card--lg` / `tpl-grid--lg`（见 [`card.md`](./card.md)）。

### 业务卡片（`comps/business/`）

| 文件 | 模板名 | 默认 `size` | 说明 |
| --- | --- | --- | --- |
| `comps/business/material.ts` | `tpl_material_card` | `sm` | 素材卡列表，支持 `it.size` 与 `row.size` |
| `comps/business/workspace.ts` | `tpl_workspace_design_card` | `md` | 设计文件卡列表，支持 `it.size` 与 `rowitem.size` |
| `comps/business/plugin.ts` | `tpl_plugin_card` | `lg` | 插件卡列表，支持 `it.size` 与 `row.size` |

尺寸映射与 `tpl-card` / `tpl-grid` 一致，详见各自的模块文档。

### 表单（`comps/forms/form/tpl.ts`）

| 模板名 | 接收 | 说明 |
| --- | --- | --- |
| `tpl_search` | `SearchConfig` | 搜索框，默认 id `tpl_search` |
| `tpl_input` | `{ label?, name?, type?, placeholder?, value? }` | 带标签输入 |
| `tpl_form_row` | `{ key, title, description?, input, button? }` | 左右分栏表单行 |
| `tpl_upload_row` | `UploadRow` | 头像 + 说明 + 上传按钮 + 隐藏 file input |
| `tpl_markdown_editor` | `MarkdownEditorData` | 编辑 / 预览标签 + Markdown textarea + 预览区 |

### 对话框（`comps/feedback/dialog/`）

| 名称 | 说明 |
| --- | --- |
| `tpl_dialog_alert` | 仅一个确认按钮 |
| `tpl_dialog_confirm` | 确认 + 取消，`danger` 时确认按钮为错误色 |
| `tpl_dialog_form` | 多字段表单（`fields` 数组） |
| `tpl_dialog_input` | 单输入别名，内部 include `tpl_dialog_form` |
| `openDialog(node, options)` | 渲染并等待用户操作，返回 `{ confirmed, values }` |

```ts
import { openDialog } from "@funxdata/template/uicomps";

const result = await openDialog(document.getElementById("popup")!, {
  title: "重命名",
  fields: [{ name: "name", label: "名称", value: "旧名称" }],
});

if (result.confirmed) {
  console.log(result.values.name);
}
```

`openDialog` 的行为：

- 表单场景自动聚焦并选中第一个输入框；
- `Escape` 关闭并返回 `confirmed: false`；
- `closeOnMask` 默认 `true`，点击遮罩关闭；
- 关闭前读取所有 `[data-field]` 下的 input 值。

### 布局（`comps/layout/shell/tpl.ts`）

| 模板名 | 接收 | 说明 |
| --- | --- | --- |
| `tpl_shell` | `ShellData` | aside + main + panel 三栏 |
| `tpl_thread` | `ThreadData` | 固定头 + 滚动消息区 + composer |
| `tpl_thread_message` | `ThreadMessage` | 单条消息，`role` 控制左右对齐 |

`tpl_shell` 的 `mainTpl` / `asideTpl` / `panelTpl` 都是已注册的模板名，
这样可以不依赖字符串拼接就能组合页面。

---

## 2. include 约定

- 子模板的数据就是 `it`：`include("tpl_media_card", item)`。
- 需要包一层时显式写：`include("tpl_page_empty", { empty: it.empty })`。
- 循环里只传当前项，不要在子模板里再访问父级数据。
- 模板名统一注册在 `src/templates.ts`，新增模板必须同步注册（同步与异步缓存都要写）。
- `element` 模板如果要被 `include`，必须先注册；否则直接 `renderString` 使用。

---

## 3. 事件约定

模板不绑定事件，只输出 `data-action`：

```html
<button data-action="rename">重命名</button>
```

业务层统一委托：

```ts
app.addEventListener("click", (event) => {
  const action = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
  if (!action) return;
  console.log(action.dataset.action, action.dataset);
});
```

卡片右上角的 `data-action="menu"` 已经在 demo 中处理为展开/收起下拉。

---

## 4. 样式约定

| 用途 | 类 |
| --- | --- |
| 页面骨架 | `tpl-page*`、`tpl-shell*`、`tpl-thread*` |
| 列表/卡片 | `tpl-grid`、`tpl-card*`、`tpl-setting-*` |
| 控件 | `vg-btn`、`vg-icon`、`vg-avatar`、`vg-dropdowns`、`vg-dialog-*` |

新增组件时：

1. 先看现有 `tpl-*` 类能否复用；
2. 需要新类时，到 [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提 issue/PR，
   并同步 [`../guide/style-binding.md`](../guide/style-binding.md) 的 class 映射；
3. 不引入 transition / animation，不写内联样式。

---

## 5. 选择 element 还是 comps

| 需求 | 放哪层 |
| --- | --- |
| 一个按钮、图标、链接、滑块、输入框 | `element/` |
| 多个元素组成的可复用区块（搜索框 + 按钮、卡片、导航列表、聊天输入区） | `comps/` |
| 整页布局与页面数据 | `template/` |

判断标准与依赖方向见 [`../guide/architecture.md`](../guide/architecture.md)，
最小元素见 [`../ele/index.md`](../ele/index.md)。
