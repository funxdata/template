# rate 评分

`element/rate/index.ts` 提供 `tpl_rate`：参考 Element Plus Rate，支持 `max`、`allowHalf`、
`showScore`、`showText`、`disabled` 与 `clearable`。

## 用法

```ts
import { tpl_rate } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_rate, {
  value: 3,
  max: 5,
  allowHalf: true,
  showScore: true,
  label: "服务评分",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `value` | 当前评分 |
| `max` | 最大分值，默认 5 |
| `allowHalf` | 是否允许半星 |
| `showScore` / `showText` | 显示分数 / 文案 |
| `texts` | 分档文案 |
| `disabled` | 只读 |
| `label` | `aria-label` |

## 效果

```html
<div class="vg-rate" role="slider" aria-valuenow="3" aria-valuemin="0" aria-valuemax="5" aria-label="服务评分" tabindex="0">
  <span class="vg-rate-item select" data-value="1"><i class="vg-icon icon-star" aria-hidden="true"></i></span>
  <span class="vg-rate-item select" data-value="2"><i class="vg-icon icon-star" aria-hidden="true"></i></span>
  <span class="vg-rate-item select" data-value="3"><i class="vg-icon icon-star" aria-hidden="true"></i></span>
  <span class="vg-rate-item" data-value="4"><i class="vg-icon icon-star" aria-hidden="true"></i></span>
  <span class="vg-rate-item" data-value="5"><i class="vg-icon icon-star" aria-hidden="true"></i></span>
  <span class="vg-rate-text">3 分</span>
</div>
```

点击代码块上方的「预览」按钮查看；预览中点击星星可切换评分。
