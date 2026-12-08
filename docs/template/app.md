# app 应用壳

`template/app/index.ts` 提供 `app_tpl`：左侧栏 + 主内容壳。

## 数据

```ts
{
  aside: {
    brand?: string;
    logo?: string;
    home?: string;
    items: NavItem[];
    user?: { name?: string; avatar?: string; href?: string };
  };
  page: string;                       // 已注册的页面模板名
  pageData: Record<string, unknown>;  // 页面数据
}
```

## 用法

```ts
import { app_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(app_tpl, {
  aside: {
    brand: "template",
    logo: "/logo.png",
    home: "#material",
    items: [
      { href: "#material", icon: "icon-folder-on", title: "素材", active: true },
      { href: "#setting", icon: "icon-setting", title: "设置" },
    ],
  },
  page: "material_tpl",
  pageData: { title: "素材管理" },
});
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">应用壳</p>
    <p class="vg-card-text">左侧栏承载导航，主内容通过 page / pageData 动态组合。</p>
  </div>
</div>
```

页面模板与数据契约见 [`./index.md`](./index.md)。
