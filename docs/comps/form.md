# form 表单

`comps/forms/form/tpl.ts` 提供搜索框、输入行、表单行与上传行。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_search` | `SearchConfig` | 搜索框，默认 id `tpl_search` |
| `tpl_input` | `{ label?, name?, type?, placeholder?, value? }` | 带标签输入 |
| `tpl_form_row` | `{ key, title, description?, input, button? }` | 左右分栏表单行 |
| `tpl_upload_row` | `UploadRow` | 头像 + 说明 + 上传按钮 + 隐藏 file input |

## 用法

```ts
import { tpl_search, tpl_input } from "@funxdata/template/uicomps";

const search = tpl.renderString(tpl_search, { placeholder: "搜索素材" });
const input = tpl.renderString(tpl_input, {
  label: "项目名称",
  name: "name",
  placeholder: "请输入名称",
});
```

## 效果

```html
<div class="vg-input input-size-md">
  <input placeholder="搜索素材" />
</div>
<button class="vg-btn btn-type-brand">搜索</button>
<label class="vg-label">项目名称</label>
<div class="vg-input input-size-md">
  <input placeholder="请输入名称" />
</div>
```
