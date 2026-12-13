# 从下游自定义模板迁移

`dytescn/ui` 下的项目仍各自维护 `app_tpl` / `project_tpl` / `workspace_tpl` /
`setting_tpl` 与 `dialog_*_tpl`。本文件给出迁移到 `template/` 整页模板与
`comps/feedback/dialog` 的字段映射、注册方式和删除清单。

迁移顺序建议：

1. 先接入 `registerTemplateSet` 或 `registerAllTemplates`（见
   [`template-registration.md`](../guide/template-registration.md)），保证依赖完整；
2. 用整页模板替换本地页面模板；
3. 用 `tpl_dialog_*` + `openDialog()` 替换本地对话框模板与 `.replace` 渲染；
4. 删除本地模板、字符串替换和重复的 class/DOM；
5. 页面交由用户在 `deno task view` 中确认，不在开发过程中自动截图。

---

## 1. 通用约束

- 模板字符串只通过 `TplToHtml.renderString` / `renderStringAsync` 渲染；
- **禁止**用 `String.replace` 替换 `<%= ... %>` 占位符（见
  [`style-binding.md`](../guide/style-binding.md#6-禁止用-replace-渲染模板)）；
- 页面数据按 `types/page.ts` 的 `PageBase` 组织，按钮统一用 `PageAction`；
- 事件统一走 `data-action` / `data-dialog-action`，模板不绑定事件；
- 不复制 stylesheet 的 CSS，不写内联样式。

---

## 2. material_ui / plugins_ui → `material_tpl`

### 字段映射

| 下游字段 | template 字段 | 说明 |
| --- | --- | --- |
| `app_tpl` 的 `title` | `title` | 页面标题 |
| `search` / `searchHtml` | `search` | `{ id?, placeholder?, value? }` |
| `toolbar` / `toolbarHtml` | `toolbarActions`、`filters`、`slots.toolbarLeft/Right` | 工具条按钮与筛选 |
| `grid` / `cardsHtml` | `items`、`slots.grid` | `MediaCardItem[]` 或自定义插槽 |
| `empty` / `emptyHtml` | `empty`、`slots.empty` | 空状态 |
| `pagination` | `pagination` | `{ total, amount, num }` |

### 迁移前

```ts
const html = app_tpl
  .replace("<%=it.title%>", title)
  .replace("<%=it.search%>", searchHtml)
  .replace("<%=it.grid%>", cardsHtml);
```

### 迁移后

```ts
import { material_tpl } from "@funxdata/template/uitpl";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["material_tpl"]);

const html = tpl.renderString(material_tpl, {
  title: "素材管理",
  search: { id: "material_search", placeholder: "搜索素材" },
  toolbarActions: [{ key: "upload", title: "上传", variant: "brand" }],
  tabs: [{ key: "all", title: "全部", active: true }],
  items: mediaItems,
  empty: { title: "暂无素材", description: "点击右上角上传" },
  pagination: { total: 128, amount: 13, num: 1 },
});
```

### 注册集合

`registerTemplateSet(tpl, ["material_tpl"])` 会自动补齐
`tpl_media_grid`、`tpl_media_card`、`tpl_page_header`、`tpl_page_toolbar`、
`tpl_tabs`、`tpl_action`、`tpl_search`、`tpl_pagination`、`tpl_page_empty`。

### 删除清单

- 本地 `material_ui/src/templates.ts` 的 `app_tpl` / 卡片 HTML；
- 本地搜索、分页、空状态的字符串拼接；
- 本地对话框模板（见第 7 节）。

---

## 3. workspace_ui → `project_tpl`

### 字段映射

| 下游字段 | template 字段 | 说明 |
| --- | --- | --- |
| `project_tpl` 的 `title` | `title` | 页面标题 |
| `search` | `search` | 搜索框 |
| `addCard` | `addCard` | `{ key, title, icon?, id?, attrs? }` |
| `projects` / `cards` | `items` | `ProjectCardItem[]` |
| `empty` | `empty` | 空状态 |
| `pagination` | `pagination` | 分页 |

### 迁移后

```ts
import { project_tpl } from "@funxdata/template/uitpl";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["project_tpl"]);

const html = tpl.renderString(project_tpl, {
  title: "所有项目",
  search: { placeholder: "搜索项目" },
  addCard: { key: "create-project", title: "新建项目" },
  items: projects,
  empty: { title: "暂无项目" },
});
```

### 注册集合

`registerTemplateSet(tpl, ["project_tpl"])` 会自动补齐 `tpl_project_grid`、
`tpl_project_card`、`tpl_add_card`、`tpl_page_empty`。

---

## 4. workspace_ui → `workspace_tpl`

### 字段映射

| 下游字段 | template 字段 | 说明 |
| --- | --- | --- |
| `project` | `project` | `{ uuid?, name, description? }` |
| `active` / `activeTab` | `activeTab` | 当前标签 |
| `tabs` | `tabs` | `TabItem[]`，支持 `key` / `title` / `active` |
| `files` | `files` | `DesignFileItem[]` |
| `breadcrumbs` | `breadcrumbs` | `BreadcrumbItem[]` |
| `actions` | `actions` | 页头操作 |

### 迁移后

```ts
import { workspace_tpl } from "@funxdata/template/uitpl";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["workspace_tpl"]);

const html = tpl.renderString(workspace_tpl, {
  title: "品牌升级",
  project: { uuid: "p-1", name: "品牌升级" },
  tabs: [
    { key: "files", title: "文件", active: true },
    { key: "setting", title: "设置" },
  ],
  activeTab: "files",
  breadcrumbs: [{ title: "所有项目", href: "#project" }, { title: "品牌升级" }],
  files: designFiles,
  actions: [{ key: "new-design", title: "新建设计文件", variant: "brand" }],
});
```

### 注册集合

`registerTemplateSet(tpl, ["workspace_tpl"])` 会自动补齐 `tpl_page_header`、
`tpl_tabs`、`tpl_breadcrumbs`、`tpl_action`、`tpl_design_grid`、
`tpl_design_card`、`tpl_page_empty`。

---

## 5. setting_ui → `setting_tpl`

### 字段映射

| 下游字段 | template 字段 | 说明 |
| --- | --- | --- |
| `setting_tpl` 的 `title` | `title` | 页面标题 |
| `tabs` | `tabs` | `TabItem[]`，由 `tpl_tabs` 渲染 |
| `activeTab` | `activeTab` | 当前标签 |
| `content` / `contentHtml` | `items`、`groups`、`slots.body` | 设置行或自定义主体 |
| `groups` | `groups` | `{ key, title, extra?, items }[]` |

### 迁移后

```ts
import { setting_tpl } from "@funxdata/template/uitpl";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["setting_tpl"]);

const html = tpl.renderString(setting_tpl, {
  title: "设置",
  tabs: [
    { key: "general", title: "通用", active: true },
    { key: "designsoft", title: "设计软件" },
  ],
  items: [
    { key: "name", title: "项目名称", value: "品牌升级" },
    {
      key: "delete",
      title: "删除项目",
      description: "删除后不可恢复",
      button: { key: "delete", title: "删除", variant: "error" },
    },
  ],
  groups: [
    {
      key: "software",
      title: "设计软件",
      items: [{ key: "ps", title: "Photoshop", value: "已安装" }],
    },
  ],
});
```

### 注册集合

`registerTemplateSet(tpl, ["setting_tpl"])` 会自动补齐 `tpl_page_header`、
`tpl_tabs`、`tpl_section_header`、`tpl_setting_list`、`tpl_setting_item`、
`tpl_action`、`tpl_page_empty`。

旧项目若继续使用 `.vg-tabs` 结构，可单独渲染 `tpl_vg_tabs`，见
[`setting.md`](./setting.md#tabs-渲染)。

---

## 6. chat_ui → `chattpl`

### 字段映射

| 下游字段 | template 字段 | 说明 |
| --- | --- | --- |
| `app_tpl` 的 `threads` | `threads` | `ChatThread[]` |
| `messages` | `messages` | `ChatMessage[]` |
| `composer` | `composer` | 输入区数据 |
| `header` | `header` | 线程头部 |
| `welcome` | `welcome` | 空消息时的欢迎页 |
| 自定义区块 | `slots` | `threadList` / `header` / `message` / `welcome` / `composer` |

`slots.*` 不传 `data` 时默认继承外层 `it`；`slots.message` 默认拿到单条消息。
详见 [`chat-thread.md`](../comps/chat-thread.md#插槽)。

### 迁移后

```ts
import { chattpl } from "@funxdata/template/uitpl";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["chattpl"]);

const html = tpl.renderString(chattpl, {
  threads: chatThreads,
  header: { title: "设计聊天页", model: { name: "Fable 5.1" } },
  messages: chatMessages,
  composer: { placeholder: "输入消息…" },
  slots: {
    composer: { tpl: "my_rich_composer", data: { placeholder: "富文本输入…" } },
  },
});
```

### 注册集合

`registerTemplateSet(tpl, ["chattpl"])` 会自动补齐 `tpl_chat_thread` 及其
`threadList` / `header` / `message` / `welcome` / `composer` 子模板；
动态插槽模板（`my_rich_composer`）需要单独注册。

---

## 7. 对话框迁移

旧项目常见写法：

```ts
const html = dialog_alert_tpl
  .replace("<%=it.title%>", title)
  .replace("<%=it.message%>", message);
document.getElementById("popup")!.innerHTML = html;
```

迁移为：

```ts
import { openDialog } from "@funxdata/template/uicomps";
import { registerTemplateSet } from "@funxdata/template/templates";

registerTemplateSet(tpl, ["tpl_dialog_alert", "tpl_dialog_confirm", "tpl_dialog_form"]);

const result = await openDialog(document.getElementById("popup")!, {
  title: "重命名",
  fields: [{ name: "name", label: "名称", value: "旧名称" }],
});

if (result.confirmed) {
  console.log(result.values.name);
}
```

字段/事件映射：

| 旧写法 | 新写法 |
| --- | --- |
| `#define` / `#cancel` 按钮 | `data-dialog-action="confirm"` / `"cancel"` |
| `<%=it.title%>` 字符串替换 | `openDialog()` 或 `renderString(tpl_dialog_alert, data)` |
| 手写 `btn-type-error` | `danger: true` |
| 本地 `dialog_input_tpl` | `tpl_dialog_input`（内部 include `tpl_dialog_form`） |
| 读取输入框 | `openDialog()` 返回的 `values`，或读取 `[data-field]` 下的 input |

详细说明见 [`../comps/dialog.md`](../comps/dialog.md#从下游对话框迁移)。

---

## 8. 迁移检查清单

- [ ] 用 `registerTemplateSet` 注册入口模板，依赖自动补齐；
- [ ] 页面数据按 `PageBase` / 各页面契约映射，不再拼 HTML；
- [ ] 对话框改用 `tpl_dialog_*` + `openDialog()`；
- [ ] 删除本地整页模板、`dialog_*_tpl`、`.replace` 渲染代码；
- [ ] 删除重复的搜索框、分页、空状态 DOM；
- [ ] 事件统一为 `data-action` / `data-dialog-action`；
- [ ] `deno task test`、`deno task check:classes` 通过；
- [ ] 页面视觉效果由用户在 `deno task view` 中确认。
