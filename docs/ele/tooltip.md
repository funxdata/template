# tooltip 提示

`element/tooltip/index.ts` 提供 `tpl_tooltip`：`vg-tooltip` + `tooltip-position-*`，
默认依赖 CSS hover / focus 展示。

## 用法

```ts
import { tpl_tooltip } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_tooltip, {
  content: "最多 20 个字符",
  trigger: "名称",
  position: "top",
  id: "name-tip",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `content` | 提示内容 |
| `trigger` | 触发器内容（插槽） |
| `position` | `top` / `right` / `bottom` / `left` |
| `id` | 用于 `aria-describedby` |

触发器应可聚焦；需要无障碍关联时，在触发器上设置
`aria-describedby="<id>"`。

## 效果

```html
<span class="vg-tooltip tooltip-position-top" data-tip="最多 20 个字符">
  名称
</span>
```
