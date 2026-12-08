# docs 文档页

`template/docs/index.ts` 提供 `docs_tpl`：顶部导航 + 分类侧栏 + 内容区，
使用 stylesheet 文档站的 `doc-*` 布局与 `funxmark.css` 排版。

## 数据

```ts
{
  title: string;
  subtitle?: string;
  sections: Array<{
    key: string;
    title: string;
    extra?: string;
    items: Array<{ name: string; desc: string; path?: string }>;
  }>;
}
```

## 用法

```ts
import { docs_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(docs_tpl, {
  title: "模板文档",
  sections: [
    {
      key: "guide",
      title: "Guide 指南",
      items: [{ name: "三层结构", desc: "element → comps → template", path: "docs/guide/architecture.md" }],
    },
  ],
});
```

## 说明

- 当前演示站由 `src/app.ts` 直接加载 `docs/*.md`，不再渲染 `docs_tpl`。
- 业务项目仍可使用 `docs_tpl` 做数据驱动的说明页。

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">模板文档</p>
    <p class="vg-card-text">顶部导航 + 分类侧栏 + 内容区，由 docs_tpl 的 sections 数据驱动。</p>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看文档条目样式。
