# dropdown 下拉菜单

`comps/forms/dropdown/tpl.ts` 提供 `tpl_dropdown`：触发器 + 菜单项，支持危险项与分隔线。

## 用法

```ts
import { tpl_dropdown } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_dropdown, {
  trigger: "更多操作",
  menuId: "project-menu",
  items: [
    { label: "编辑", value: "edit" },
    { label: "复制", value: "copy" },
    { label: "删除", value: "delete", danger: true, dividerBefore: true },
  ],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `trigger` | 触发器文字 |
| `items[].label` | 菜单项文字 |
| `items[].value` | 选项值，输出 `data-value` |
| `items[].danger` | 危险操作，追加 `deletetxt` |
| `items[].disabled` | 禁用态 |
| `items[].dividerBefore` | 在此项前输出分隔线 |
| `open` / `menuId` | 展开态与 `aria-controls` |

触发器输出 `aria-haspopup="menu"` 与 `aria-expanded`。

## 效果

```html
<div class="vg-dropdown">
  <div class="vg-dropdown-title">
    <span class="names">更多操作</span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </div>
  <div class="vg-dropdown-content">
    <div class="vg-dropdown-li">编辑</div>
    <div class="vg-dropdown-li">复制</div>
    <div class="vg-dropdown-li deletetxt">删除</div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看效果；点击触发器可展开/收起菜单。
