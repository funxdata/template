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

## 操作分支

`tpl_media_card` 的 `actions` 有两种展示方式，由 `actionsLayout` 控制：

| 分支 | 触发 | 输出 | 样式依赖 |
| --- | --- | --- | --- |
| dropdown | 默认 | `.tpl-card-tools > .vg-dropdowns`，操作项为 `<li data-action>` | `.vg-dropdowns*` |
| inline | `actionsLayout: "inline"` | `.tpl-card-tools.tpl-card-tools-inline > .tpl-card-action`，操作项为 `<button data-action>` | `.tpl-card-tools-inline`、`.tpl-card-action` |

```html
<!-- inline 分支 -->
<div class="tpl-card-tools tpl-card-tools-inline">
  <button class="vg-btn btn-size-md tpl-card-action" type="button" data-action="rename">重命名</button>
  <button class="vg-btn btn-size-md btn-type-error tpl-card-action" type="button" data-action="delete">删除</button>
</div>

<!-- dropdown 分支 -->
<div class="tpl-card-tools">
  <div class="vg-dropdowns">
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="menu" title="更多">
      <i class="vg-icon icon-dots"></i>
    </button>
    <ul class="vg-dropdowns-content hide">
      <li class="vg-dropdowns-li" data-action="rename">重命名</li>
      <li class="vg-dropdowns-li color-error" data-action="delete">删除</li>
    </ul>
  </div>
</div>
```

两种分支共用同一份数据模型（`PageAction`）：

| 字段 | 说明 |
| --- | --- |
| `key` | 业务标识，输出到 `data-action`，事件统一委托 |
| `title` | 显示文字 |
| `variant` | `error` 时输出 `btn-type-error` / `color-error` |
| `disabled` | 禁用按钮（仅 inline 的 `<button>` 生效） |
| `id` / `attrs` | 透传到操作元素，便于稳定选择器 |
| `className` | 追加 class；inline 会与 `tpl-card-action` 合并 |

约定：

- 事件统一监听 `data-action`，不要绑定 `<li>` 或 `<button>` 的具体层级；
- inline 分支的 `tpl-card-action` 用于和图标按钮区分，样式库据此恢复文字按钮的
  宽高与内边距；
- `.tpl-card-tools-inline` 期望 `position: static`、`opacity: 1`、
  `justify-content: flex-end`，由 `funxdata/stylesheet` 提供；
- 新增操作分支时，同步更新本表与 `docs/dev/class-contract.md`。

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
