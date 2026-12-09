# page 页面骨架

`comps/layout/page/tpl.ts` 提供页面级骨架：页头、工具条、区块头、空状态与设置列表。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_action` | 单个 `PageAction` | 按钮或链接；有 `href` 渲染 `<a>`，否则 `<button>` |
| `tpl_page_header` | 页面数据 | 标题、副标题、右侧 `actions` |
| `tpl_page_toolbar` | 页面数据 | `search`、`filters`、`toolbarActions`、`pagination` |
| `tpl_section_header` | `{ title, extra? }` | 区块标题与右侧说明 |
| `tpl_page_empty` | `{ empty }` | 空状态：图标、标题、描述 |
| `tpl_setting_item` | 单个 `SettingItem` | 设置行 |
| `tpl_setting_list` | `{ items, empty? }` | 设置列表，空时渲染空状态 |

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
