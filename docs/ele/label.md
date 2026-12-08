# label 表单标签

`element/label/index.ts` 提供 `tpl_label`：`vg-label`，支持 strong 标记与必填星号。

## 用法

```ts
import { tpl_label } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_label, {
  text: "项目名称",
  for: "project-name",
  required: true,
});

const strong = tpl.renderString(tpl_label, {
  text: "项目名称",
  strong: true,
  strongText: "必填",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `text` | 标签文字 |
| `for` | 关联输入框 id |
| `strong` | 显示强调标记 |
| `strongText` | 强调文字，默认「必填」 |
| `required` | 输出必填星号 |
| `disabled` | 禁用态 |

## 效果

```html
<label class="vg-label">名称</label>
<label class="vg-label on-strong">
  <span class="vg-label-strong">必填</span>
  <span>项目名称</span>
</label>
<label class="vg-label vg-label-required">项目名称</label>
```
