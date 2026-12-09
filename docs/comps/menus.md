# menus 菜单

`comps/navigation/menus/tpl.ts` 提供 `tpl_menus`：`vg-menus` + `menus-bars`，选中项追加 `select`。

## 用法

```ts
import { tpl_menus } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_menus, {
  items: [
    { title: "首页", href: "/", icon: "icon-home" },
    { title: "数据", href: "/data", icon: "icon-chart", active: true },
  ],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `items[].title` | 菜单文字 |
| `items[].href` | 跳转地址 |
| `items[].icon` | 图标名 |
| `items[].active` | 选中态，追加 `select` 与 `aria-current` |

## 效果

```html
<ul class="vg-menus">
  <li class="vg-menus-li">
    <div class="menus-bars">
      <i class="vg-icon icon-home" aria-hidden="true"></i>
      <span>首页</span>
    </div>
  </li>
  <li class="vg-menus-li select">
    <div class="menus-bars">
      <i class="vg-icon icon-chart" aria-hidden="true"></i>
      <span>数据</span>
    </div>
  </li>
</ul>
```
