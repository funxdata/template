# nav 导航

`comps/navigation/nav/tpl.ts` 提供应用侧栏、标签页与面包屑。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_app_aside` | `{ logo, home?, brand?, items, user?, slots?, className?, attrs? }` | 图标侧栏，选中项输出 `aria-current="page"`；`slots.extra` / `slots.footer` 插入业务控件 |
| `tpl_tabs` | `{ items: TabItem[] }` | 有 `href` 为链接，否则为 `data-tab` 按钮 |
| `tpl_breadcrumbs` | `{ items: BreadcrumbItem[] }` | 最后一项为当前页 |

## 用法

```ts
import { tpl_app_aside, tpl_breadcrumbs } from "@funxdata/template/uicomps";

const aside = tpl.renderString(tpl_app_aside, {
  logo: "/logo.png",
  home: "#material",
  items: [
    { href: "#material", icon: "icon-folder-on", title: "素材", active: true },
    { href: "#setting", icon: "icon-setting", title: "设置" },
  ],
});
```

## 效果

```html
<aside class="vg-asides-doc">
  <div class="vg-asides-menus">
    <div class="vg-asides-menus-content">
      <a href="#/comps/nav" class="menu-item select">导航</a>
      <a href="#/comps/card" class="menu-item">卡片</a>
      <a href="#/comps/form" class="menu-item">表单</a>
    </div>
  </div>
</aside>
```
