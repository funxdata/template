# card 卡片

`comps/data-display/card/tpl.ts` 提供素材卡、项目卡、设计文件卡、新建卡与三种网格。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_media_card` | 单个 `MediaCardItem` | 素材卡；`actionsLayout: "dropdown"`（默认）/ `"inline"` 控制操作展示 |
| `tpl_project_card` | 单个 `ProjectCardItem` | 整卡可点击 |
| `tpl_design_card` | 单个 `DesignFileItem` | 设计文件卡，悬停操作 |
| `tpl_add_card` | `{ key, title, icon?, id?, className?, attrs? }` | 虚线新建卡；支持 id / data-* 透传 |
| `tpl_media_grid` / `tpl_project_grid` / `tpl_design_grid` | `{ items, empty?, addCard?, gridAttrs?, gridClassName? }` | 网格 + 空状态（`empty` 可为 `EmptyState` 或插槽 `{ html }` / `{ tpl, data }`） |

## 用法

```ts
import { tpl_media_grid } from "@funxdata/template/uicomps";

const grid = tpl.renderString(tpl_media_grid, {
  items: [{ id: "1", name: "品牌升级", cover: "/cover.png", type_icon: "icon-image" }],
  empty: { title: "暂无素材" },
});
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">2026 年度品牌项目，包含主视觉与延展素材。</p>
  </div>
</div>
```
