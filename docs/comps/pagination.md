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

## 注册名

| 名称 | 说明 |
| --- | --- |
| `pagination` | 模板字符串本体，可直接 `tpl.renderString(pagination, data)` |
| `tpl_pagination` | 注册到 `Tpl.loadTemplate` 的名字；`tpl_page_toolbar` 与 `list_tpl` 通过 `include("tpl_pagination", data)` 引用 |

`tpl_page_toolbar` / `list_tpl` 带分页数据时会 include `tpl_pagination`，下游注册
页面模板时必须同时注册它，否则会报“模板 tpl_pagination 不存在”：

```ts
import {
  pagination,
  tpl_action,
  tpl_page_toolbar,
  tpl_pagination,
  tpl_search,
} from "@funxdata/template/uicomps";

const templates = {
  tpl_page_toolbar,
  tpl_search,
  tpl_action,
  tpl_pagination,
};
```

`pagination` 保留为模板本体，`tpl_pagination` 是其注册别名，两者内容相同；
新增代码建议直接导入 `tpl_pagination`，与内部注册表和 include 名保持一致。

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
