# footer 页脚

`comps/layout/footer/tpl.ts` 提供 `tpl_footer`：`vg-footer`，与页头配套组成页面骨架。

## 用法

```ts
import { tpl_footer } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_footer, {
  text: "© 2026 funxdata",
  links: [
    { title: "隐私政策", href: "/privacy" },
    { title: "服务条款", href: "/terms" },
  ],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `text` | 左侧文案 |
| `links` | `{ title, href }[]` |

## 效果

```html
<footer class="vg-footer">
  <span>© 2026 funxdata</span>
  <div class="vg-footer-links">
    <a href="#">隐私政策</a>
    <a href="#">服务条款</a>
    <a href="#">联系我们</a>
  </div>
</footer>
```
