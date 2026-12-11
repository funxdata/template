# page 页面骨架

`comps/layout/page/tpl.ts` 提供页面级骨架：页头、工具条、区块头、空状态与设置列表。

```ts
import { tpl_page, tpl_page_body, tpl_page_section } from "@funxdata/template/uicomps";
```

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_page` | 页面数据 + `slots?` | 页面骨架：页头 + 工具条 + 主体，支持命名插槽 |
| `tpl_page_body` | `{ content?, sections?, attrs?, className? }` | 页面主体容器 |
| `tpl_page_section` | `{ title?, extra?, content?, attrs?, className? }` | 页面区块 |
| `tpl_action` | 单个 `PageAction` | 按钮或链接；有 `href` 渲染 `<a>`，否则 `<button>`；支持 `id` / `className` / `attrs` 透传 |
| `tpl_page_header` | 页面数据 | 标题、副标题、右侧 `actions` |
| `tpl_page_toolbar` | 页面数据 | `search`、`filters`、`toolbarActions`、`pagination`；支持左右命名插槽 |
| `tpl_section_header` | `{ title, extra? }` | 区块标题与右侧说明 |
| `tpl_page_empty` | `{ empty }` | 空状态：图标、标题、描述 |
| `tpl_setting_item` | 单个 `SettingItem` | 设置行 |
| `tpl_setting_list` | `{ items, empty? }` | 设置列表，空时渲染空状态 |

## 插槽

页面模板（`material_tpl` / `project_tpl` / `workspace_tpl` / `setting_tpl`）与独立的
`tpl_page` 都支持 `slots`，每个插槽可以是 `{ html }`（已渲染 HTML）或
`{ tpl, data }`（已注册模板名 + 数据）：

| 插槽 | 作用 |
| --- | --- |
| `header` / `toolbar` / `body` | 替换页头、工具条、主体 |
| `grid` | 替换网格；只传 `attrs` / `className` 时透传给默认网格 |
| `empty` | 替换空状态 |
| `toolbarLeft` / `toolbarRight` | 替换工具条左右区域（也支持 `leftHtml` / `leftTpl` / `rightHtml` / `rightTpl`） |

`pageAttrs`、`bodyAttrs` 分别透传到页面根节点与主体容器。例如让素材网格带上
业务需要的 id：

```ts
const html = tpl.renderString(material_tpl, {
  title: "素材管理",
  items: [],
  slots: { grid: { attrs: { id: "all-cards-content" } } },
});
// <div class="tpl-grid" id="all-cards-content">…</div>
```

`tpl_action` / `tpl_add_card` 额外支持 `id`、`className`、`attrs`（`data-*` / `aria-*`），
便于业务用稳定选择器绑定事件：

```ts
{ key: "design_file_add", title: "新建设计文件", id: "design_file_add",
  attrs: { "data-uuid": "p-1" } }
```

## 用法

```ts
import { tpl_page_header, tpl_page_empty } from "@funxdata/template/uicomps";

const header = tpl.renderString(tpl_page_header, {
  title: "素材管理",
  subtitle: "全部素材",
  actions: [{ key: "upload", title: "上传", variant: "brand" }],
});
```

## 效果

```html
<main class="vg-main-doc">
  <div class="vg-card">
    <div class="vg-card-body">
      <p class="vg-card-title">素材管理</p>
      <p class="vg-card-text">页头 + 工具条 + 内容区，由 page 下的模板组合。</p>
      <button class="vg-btn btn-type-brand">上传素材</button>
    </div>
  </div>
</main>
```
