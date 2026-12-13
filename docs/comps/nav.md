# nav 导航

`comps/navigation/nav/tpl.ts` 提供应用侧栏、标签页与面包屑。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_app_aside` | `{ logo, home?, brand?, items, user?, slots?, className?, attrs? }` | 图标侧栏，选中项输出 `aria-current="page"`；`slots.extra` / `slots.footer` 插入业务控件 |
| `tpl_tabs` | `{ items: TabItem[] }` | 有 `href` 为链接，否则为 `data-tab` 按钮 |
| `tpl_vg_tabs` | `{ items: TabItem[], id?, className? }` | 旧项目兼容的 `.vg-tabs`；保留 `vg-tabs-li` / `select`，内部输出 tab 语义 |
| `tpl_breadcrumbs` | `{ items: BreadcrumbItem[] }` | 最后一项为当前页 |

## tabs 语义与兼容

`tpl_tabs` 与 `tpl_vg_tabs` 都输出 `role="tablist"` / `role="tab"` /
`aria-selected`，区别只在容器 class：

- `tpl_tabs`：新版 `.tpl-tabs` 结构；
- `tpl_vg_tabs`：旧项目 `.vg-tabs` 结构，额外保留 `data-tab` 在 `<li>` 上，
  现有事件委托可以直接工作。

`tpl_vg_tabs` 的 DOM 契约：

```html
<ul class="vg-tabs" role="tablist">
  <li class="vg-tabs-li select" data-tab="general">
    <button type="button" class="vg-tabs-btn" role="tab" aria-selected="true">通用</button>
  </li>
  <li class="vg-tabs-li" data-tab="design">
    <button type="button" class="vg-tabs-btn" role="tab" aria-selected="false">设计软件</button>
  </li>
  <li class="vg-tabs-li" data-tab="members">
    <button type="button" class="vg-tabs-btn" role="tab" aria-selected="false" disabled>成员</button>
  </li>
</ul>
```

| 字段 | 说明 |
| --- | --- |
| `key` | 输出到 `<li data-tab>`，事件委托读取 |
| `title` | 按钮/链接文字 |
| `active` | 输出 `select` 类与 `aria-selected="true"` |
| `href` | 有值时渲染 `<a role="tab">`，保持链接跳转 |
| `disabled` | 无 `href` 时输出 `disabled`；有 `href` 时输出 `aria-disabled="true" tabindex="-1"` |

样式契约：`.vg-tabs`、`.vg-tabs-li`、`.vg-tabs-li.select` 沿用 stylesheet 现有规则；
新增的 `.vg-tabs-btn` 需要 stylesheet 提供 `background: none`、`border: 0`、
`font: inherit`、`cursor: pointer` 等基础按钮重置，以及 `:disabled` 的弱化样式。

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
