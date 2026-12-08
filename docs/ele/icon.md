# icon 图标

`element/icon/index.ts` 提供 `tpl_icon`：输出 `vg-icon` + `icon-*`，
图标字体由独立的 `icons` 包提供。

## 用法

```ts
import { tpl_icon } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_icon, {
  name: "search",
  size: "icon-size-md",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `name` | 图标名，支持 `search` 或 `icon-search` |
| `size` | 尺寸类：`icon-size-xs` ~ `icon-size-xxl` |
| `label` | 可访问名称；不传时视为装饰图标 |
| `spin` | 是否旋转（加载态） |

## 效果

```html
<i class="vg-icon icon-home icon-size-md" aria-hidden="true"></i>
<i class="vg-icon icon-search icon-size-lg" aria-hidden="true"></i>
<i class="vg-icon icon-loading icon-spin" role="img" aria-label="加载中"></i>
```
