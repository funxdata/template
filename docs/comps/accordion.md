# accordion 折叠面板

`comps/data-display/accordion/tpl.ts` 提供 `tpl_accordion`：列表 + 展开项，展开态追加 `select`。

## 用法

```ts
import { tpl_accordion } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_accordion, {
  key: "faq",
  items: [
    { title: "基础设置", content: "<p>默认展开内容</p>", open: true },
    { title: "高级设置", content: "<p>点击标题展开</p>" },
  ],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `items[].title` | 面板标题 |
| `items[].content` | 内容 HTML（插槽） |
| `items[].open` | 展开态，追加 `select` |
| `items[].disabled` | 禁用态 |
| `key` | 用于生成 `aria-controls` 的实例 key |

标题输出 `aria-expanded` 与 `aria-controls`，内容区 id 与之一一对应。

## 效果

```html
<ul class="vg-accordion">
  <li class="vg-accordion-li select">
    <div class="vg-accordion-title">
      <span class="name">基础设置</span>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">默认展开内容</div>
  </li>
  <li class="vg-accordion-li">
    <div class="vg-accordion-title">
      <span class="name">高级设置</span>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">点击标题展开。</div>
  </li>
</ul>
```

点击代码块上方的「预览」按钮查看效果；展开/收起可交互。
