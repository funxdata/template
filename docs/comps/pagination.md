# pagination 分页

`comps/navigation/pagination/index.ts` 提供 `pagination` 模板：总数、当前页与总页数。

## 用法

```ts
import { pagination } from "@funxdata/template/uicomps";

const html = tpl.renderString(pagination, {
  total: 128,
  amount: 13,
  num: 1,
});
```

## 数据

| 字段 | 说明 |
| --- | --- |
| `total` | 总条数 |
| `amount` | 总页数 |
| `num` | 当前页 |

首尾页会禁用对应按钮，并输出 `disabled` 属性。

## 效果

```html
<div class="vg-paginations">
  <div class="vg-paginations-pages">
    <button class="vg-paginations-btn disabled" disabled>
      <i class="vg-icon icon-left"></i>
    </button>
    <input type="number" value="1" />
    <button class="vg-paginations-btn">
      <i class="vg-icon icon-right"></i>
    </button>
  </div>
</div>
```
