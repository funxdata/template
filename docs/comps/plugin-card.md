# plugin-card 插件卡片

`comps/business/plugin.ts` 提供 `tpl_plugin_card`：插件 / 软件市场卡片列表，
展示封面、名称、类型与状态，支持已安装高亮边框和更多操作菜单。

## 数据

```ts
{
  size?: CardSize;             // 整组卡片尺寸，默认 lg（大号）
  lists: Array<{
    uuid: string;
    name: string;
    cover?: string;
    installed?: boolean;       // 已安装，追加 is-installed（高亮边框）
    type_label?: string;
    status_text?: string;
    updated_at_text?: string;
    has_update?: boolean;
    remote_version?: string;
    size?: CardSize;           // 单张卡片覆盖尺寸
  }>;
}
```

## 封面

`row.cover` 有值时渲染封面图片；没有封面图时，用名称生成占位文字：

- 中文名称：取第一个字（如「设计协作助手」→「设」）；
- 英文名称：取前三个字符（如 `coreldraw` → `cor`）；
- 占位文字使用 `.tpl-card-placeholder` 样式，放在 `.tpl-card-cover` 内居中显示。

## 尺寸

`tpl_plugin_card` 默认使用 `lg` 大号尺寸，输出 `tpl-card--lg`：

| `size` | 输出类 | 说明 |
| --- | --- | --- |
| `sm` | `tpl-card--compact` | 方形小卡 |
| `md` | 无（默认 `.tpl-card`） | 默认宽高比例 |
| `lg`（默认） | `tpl-card--lg` | 大号卡片，需 stylesheet 提供样式 |

`row.size` 可覆盖 `it.size`。`tpl-card--lg` 已在 class 契约中登记，
大号样式的具体宽高与间距由 `funxdata/stylesheet` 提供。

## 交互

模板只输出 `data-action`，由业务层事件委托处理：

| 操作 | `data-action` | 说明 |
| --- | --- | --- |
| 更多菜单 | `menu` | 展开 `.vg-dropdowns-content` |
| 设置 | `settings` | 已安装时显示 |
| 安装 / 更新 | `install` | 未安装或存在新版本时显示 |
| 卸载 | `uninstall` | 已安装时显示，使用 `color-error` |

## 用法

```ts
import { tpl_plugin_card } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_plugin_card, {
  size: "lg",
  lists: [
    {
      uuid: "p-1",
      name: "设计协作助手",
      installed: true,
      type_label: "效率",
      status_text: "已启用",
      updated_at_text: "2026-10-20",
    },
  ],
});
```

## 效果

```html
<div class="tpl-card plugin-card is-installed tpl-card--lg" data-id="p-1" data-uuid="p-1">
  <div class="tpl-card-tools">
    <div class="vg-dropdowns">
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="menu" title="更多">
        <i class="vg-icon icon-dots"></i>
      </button>
      <ul class="vg-dropdowns-content hide">
        <li class="vg-dropdowns-li" data-action="settings">设置</li>
        <li class="vg-dropdowns-li color-error" data-action="uninstall">卸载</li>
      </ul>
    </div>
  </div>
  <div class="tpl-card-cover">
    <img src="https://picsum.photos/seed/funxdata-plugin-card/640/400" alt="设计协作助手">
  </div>
  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="设计协作助手">
        <span class="tpl-card-name-text">设计协作助手</span>
      </p>
      <p class="tpl-card-meta">效率 · 已启用</p>
      <p class="tpl-card-meta">更新于 2026-10-20</p>
    </div>
  </div>
</div>
```
