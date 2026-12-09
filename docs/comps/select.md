# select 选择

`comps/forms/select/index.ts` 提供 `select_option()`：渲染下拉选择并绑定选择回调。

## 用法

```ts
import { select_option } from "@funxdata/template/uicomps";

await select_option(
  document.getElementById("select")!,
  {
    option_uid: "",
    field_name: "name",
    placeholder: "请选择",
    option_data: [
      { uuid: "1", name: "设计" },
      { uuid: "2", name: "开发" },
    ],
  },
  (uuid) => console.log(uuid),
);
```

## 数据

| 字段 | 说明 |
| --- | --- |
| `option_uid` | 当前选中项 uuid |
| `field_name` | 显示字段名 |
| `placeholder` | 未选择时的提示 |
| `option_data` | `{ uuid, name }[]` |

## 效果

```html
<div class="vg-dropdown">
  <div class="vg-dropdown-title">
    <span class="names">设计</span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </div>
  <div class="vg-dropdown-content">
    <div class="vg-dropdown-li">设计</div>
    <div class="vg-dropdown-li">开发</div>
    <div class="vg-dropdown-li">测试</div>
  </div>
</div>
```
