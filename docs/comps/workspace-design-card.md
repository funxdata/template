# workspace-design-card 设计文件卡片

`comps/business/workspace.ts` 提供 `tpl_workspace_design_card`：
工作区设计文件卡片列表，展示封面、名称、最新版本与更新时间，
悬停显示版本与更多操作。

## 数据

```ts
{
  size?: CardSize;             // 整组卡片尺寸，默认 md（默认尺寸）
  designfiles: Array<{
    uuid: string;
    name: string;
    cover?: string;            // 相对 /assets 的封面路径，缺省用默认封面
    design_type_name?: string;
    icon_svg?: string;         // 文件类型图标 svg
    latest_version_name?: string;
    updated_at_display?: string;
    size?: CardSize;           // 单张卡片覆盖尺寸
  }>;
}
```

## 尺寸

`tpl_workspace_design_card` 默认使用 `md`：

| `size` | 输出类 | 说明 |
| --- | --- | --- |
| `sm` | `tpl-card--compact` | 方形小卡 |
| `md`（默认） | 无（默认 `.tpl-card`） | 默认宽高比例 |
| `lg` | `tpl-card--lg` | 大号卡片，需 stylesheet 提供样式 |

`rowitem.size` 可覆盖 `it.size`。工作区页面 `workspace_tpl` 通过 `size` 透传，
默认 `md`。

## 交互

模板只输出 `data-action`，由业务层事件委托处理：

| 元素 / 操作 | `data-action` | 说明 |
| --- | --- | --- |
| 卡片本体 | `openFile` | 打开设计文件，带 `data-uuid` / `data-name` / `data-type-name` |
| 版本按钮 | `viewSteps` | 查看版本记录 |
| 更多按钮 | `cardMenu` | 展开 `[data-role="card-menu"]` 菜单 |
| 菜单项 | `deleteFile` | 删除文件 |

## 用法

```ts
import { tpl_workspace_design_card } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_workspace_design_card, {
  size: "md",
  designfiles: [
    {
      uuid: "f-1",
      name: "主视觉.psd",
      cover: "cover-1.png",
      latest_version_name: "v3",
      updated_at_display: "2026-10-24 18:20",
    },
  ],
});
```

## 效果

```html
<div class="tpl-card workspace-design-card" data-uuid="f-1" data-name="主视觉.psd" data-action="openFile">
  <div class="tpl-card-cover">
    <img src="https://picsum.photos/seed/funxdata-workspace-card/640/400" alt="主视觉.psd">
  </div>
  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="主视觉.psd">主视觉.psd</p>
      <p class="tpl-card-meta">最新版本：<span>v3</span></p>
      <p class="tpl-card-meta">更新于：<span>2026-10-24 18:20</span></p>
    </div>
  </div>
  <div class="tpl-card-tools">
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="viewSteps" title="查看版本" aria-label="查看版本">
      <i class="vg-icon icon-history"></i>
    </button>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="cardMenu" title="更多操作" aria-label="更多操作" aria-expanded="false">
      <i class="vg-icon icon-dots"></i>
    </button>
  </div>
</div>
```
