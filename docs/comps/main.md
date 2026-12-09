# main 主内容区

`comps/layout/main/tpl.ts` 提供 `tpl_main`：`vg-main-doc` + `vg-mains`，与页头/页脚组成骨架。

## 用法

```ts
import { tpl_main } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_main, {
  body: "<p>页面内容</p>",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `body` | 内容 HTML（插槽） |
| `fluid` | 使用流式宽度，追加 `vg-mains-fluid` |

页面中只保留一个 `main` landmark，滚动层级由页面骨架统一控制。

## 效果

```html
<main class="vg-main-doc">
  <div class="vg-mains">
    <div class="vg-card">
      <div class="vg-card-body">页面内容</div>
    </div>
  </div>
</main>
```
