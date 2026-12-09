# statistic 统计卡片

`comps/data-display/statistic/tpl.ts` 提供 `tpl_statistic`：工作台/分析页的指标卡，包含标题、
数值、趋势与说明。

## 用法

```ts
import { tpl_statistic } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_statistic, {
  title: "本月销售额",
  value: "128,600",
  prefix: "¥",
  trendText: "较上月 +12%",
  icon: "icon-chart",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `title` | 指标名称 |
| `value` | 指标值 |
| `prefix` / `suffix` | 前后缀 |
| `trendText` | 趋势说明 |
| `icon` | 右上角图标 |
| `description` | 补充说明 |

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <div class="row align-center justify-space-between">
      <p class="vg-card-title">本月销售额</p>
      <i class="vg-icon icon-chart" aria-hidden="true"></i>
    </div>
    <p class="font-size-20 font-weight-lg">¥128,600</p>
    <p class="font-size-14 color-gray-500">较上月 +12%</p>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看统计卡片效果。
