# material 素材管理

`template/material/index.ts` 提供 `material_tpl`：页头 → 工具条 → 类型标签 → 卡片网格。

## 数据

```ts
{
  ...PageBase,
  size?: CardSize;             // 卡片与网格尺寸，默认 sm
  tabs?: TabItem[];            // 全部 / 图片 / 视频 / 文档
  items?: MediaCardItem[];     // id, name, cover, type_icon, updated_at, actions, size?
  filters?: PageAction[];      // 工具条左侧筛选
  dataPage?: string;           // 页面标识 data-page，默认 material；插件市场等复用布局时可覆写
}
```

默认以 `size: "sm"` 渲染卡片与网格（输出 `tpl-grid--compact` / `tpl-card--compact`），
传 `size: "md"` 或 `"lg"` 可调整为默认 / 大号尺寸；单个 `item.size` 可覆盖整组尺寸。

## 组合

包含 `tpl_page_header`、`tpl_page_toolbar`、`tpl_tabs`、`tpl_media_grid`、`tpl_page_empty`。

## 用法

```ts
import { material_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(material_tpl, {
  title: "素材管理",
  search: { placeholder: "搜索素材" },
  tabs: [{ key: "all", title: "全部", active: true }],
  items: [],
  empty: { title: "暂无素材", description: "点击右上角上传" },
});
```

## 效果

```html
<div class="vg-input input-size-md">
  <input placeholder="搜索素材" />
</div>
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">素材卡片网格与空状态由 material 模板组合。</p>
  </div>
</div>
```
