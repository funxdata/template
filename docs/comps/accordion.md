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
| `items[].desc` | 头部简介，显示在标题下方（可选） |
| `items[].content` | 内容 HTML（插槽） |
| `items[].open` | 展开态，追加 `select` |
| `items[].disabled` | 禁用态 |
| `items[].remove` | 头部最左侧输出删除图标按钮 |
| `items[].removeAction` | 删除按钮的 `data-action`，默认 `remove` |
| `items[].removeIcon` | 删除按钮图标，默认 `icon-close`（x 型） |
| `key` | 用于生成 `aria-controls` 的实例 key |

标题输出 `aria-expanded` 与 `aria-controls`，内容区 id 与之一一对应。

## 效果

```html
<ul class="vg-accordion">
  <li class="vg-accordion-li select">
    <div class="vg-accordion-title">
      <button class="vg-btn btn-icons btn-size-sm mr-12" type="button" data-action="remove" data-key="s-1" title="删除" aria-label="删除">
        <i class="vg-icon icon-close color-error" aria-hidden="true"></i>
      </button>
      <div class="name">
        <div class="font-weight-lg">基础设置</div>
        <div class="font-size-12 color-gray-500">面板头部的简介</div>
      </div>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">默认展开内容</div>
  </li>
  <li class="vg-accordion-li">
    <div class="vg-accordion-title">
      <div class="name">
        <div class="font-weight-lg">高级设置</div>
      </div>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </div>
    <div class="vg-accordion-content">点击标题展开。</div>
  </li>
</ul>
```

点击代码块上方的「预览」按钮查看效果；展开/收起可交互。
