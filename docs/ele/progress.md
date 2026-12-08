# progress 进度条

`element/progress/index.ts` 提供 `tpl_progress`：线形 + 圆形，输出 `role="progressbar"` 与 aria 数值。

## 用法

```ts
import { tpl_progress } from "@funxdata/template/uiele";

const line = tpl.renderString(tpl_progress, { value: 60, max: 100 });
const circle = tpl.renderString(tpl_progress, { value: 60, variant: "circle" });
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `value` | 当前值，自动夹取到 0–max |
| `max` | 最大值，默认 100 |
| `variant` | `line` / `circle` |
| `label` | 是否显示百分比文字 |

## 效果

```html
<div class="vg-progresss" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
  <div class="vg-progresss-bar"><div class="bar" style="width:60%"></div></div>
  <span class="vg-progresss-text">60%</span>
</div>

<progress class="vg-progress" value="60" max="100"></progress>
```

点击代码块上方的「预览」按钮查看线形与原生进度条效果。
