# material-card 素材卡片

`comps/business/material.ts` 提供 `tpl_material_card`：素材库卡片列表，
封面、名称、更新时间与类型图标；删除按钮悬停显示。

## 数据

```ts
{
  size?: CardSize;             // 整组卡片尺寸，默认 sm（紧凑）
  lists: Array<{
    id: string | number;
    uuid?: string;
    name: string;
    cover?: string;
    updated_at?: string;
    type_icon?: string;
    size?: CardSize;           // 单张卡片覆盖尺寸
  }>;
}
```

## 尺寸

`tpl_material_card` 默认使用 `sm` 紧凑尺寸，输出 `tpl-card--compact`：

| `size` | 输出类 | 说明 |
| --- | --- | --- |
| `sm`（默认） | `tpl-card--compact` | 方形小卡，复用 stylesheet 已有 compact 样式 |
| `md` | 无（默认 `.tpl-card`） | 默认宽高比例 |
| `lg` | `tpl-card--lg` | 大号卡片，需 stylesheet 提供样式 |

`row.size` 可覆盖 `it.size`；未传 `size` 时保持与 material 页面一致的紧凑样式。

## 用法

```ts
import { tpl_material_card } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_material_card, {
  size: "sm",
  lists: [
    {
      id: 1,
      uuid: "m-1",
      name: "品牌主视觉",
      cover: "/cover.png",
      updated_at: "2026-10-20",
    },
  ],
});
```

## 效果

```html
<div class="tpl-card material-card tpl-card--compact" data-id="1" data-uuid="m-1">
  <div class="tpl-card-tools">
    <button class="vg-btn btn-size-sm tpl-card-action material-card-delete" type="button"
            data-action="delete" title="删除" aria-label="删除">
      <i class="vg-icon icon-close" aria-hidden="true"></i>
    </button>
  </div>
  <div class="tpl-card-cover">
    <img src="https://picsum.photos/seed/funxdata-material-card/600/600" alt="品牌主视觉">
  </div>
  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="品牌主视觉">品牌主视觉</p>
      <p class="tpl-card-meta">更新于 2026-10-20</p>
    </div>
  </div>
</div>
```
