# loading 加载

`element/loading/index.ts` 提供 `loading_tpl`，输出点状加载与旋转器。

## 用法

```ts
import { loading_tpl } from "@funxdata/template/uiele";

const html = tpl.renderString(loading_tpl, {});
```

## 效果

```html
<div class="loading">
  <div class="circle"></div>
  <div class="circle"></div>
  <div class="circle"></div>
  <span class="text">加载中…</span>
</div>

<div class="loading-spinner"></div>
```
