# header 页头

`comps/layout/header/tpl.ts` 提供文档站页头 `tpl_header` 与预览页头 `tpl_header_preview`。

## 用法

```ts
import { tpl_header } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_header, {
  logo: "/logo.png",
  name: "Piksel UI",
  nav: [
    { title: "指南", href: "/guide", active: true },
    { title: "元素", href: "/ele" },
    { title: "组件", href: "/comps" },
  ],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `logo` / `name` / `href` | 品牌区 |
| `nav` | `{ title, href, active }[]`，选中项追加 `select` |
| `actions` | 右侧操作 HTML（插槽） |
| `menuOpen` / `menu` | 预览页头的移动端菜单与遮罩 |

## 效果

```html
<header class="vg-headers-doc">
  <a class="logo" href="/">
    <span class="name">Piksel UI</span>
  </a>
  <nav class="nav">
    <a class="nav-li select" href="/guide">指南</a>
    <a class="nav-li" href="/ele">元素</a>
    <a class="nav-li" href="/comps">组件</a>
  </nav>
</header>
```
