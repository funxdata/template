# field 表单字段与抽屉

`comps/forms/form/tpl.ts` 与 `comps/feedback/drawer/tpl.ts` 提供旧项目编辑页常用的结构：
字段行、输入/文本域/下拉/上传、表单分组、底部操作与编辑抽屉。

## 模板

| 模板 | 说明 |
| --- | --- |
| `tpl_field` | 标签 + 控件 + 右侧留白，配合 `tpl_field_*` 使用 |
| `tpl_field_input` | `vg-input input-size-lg` 输入框 |
| `tpl_field_textarea` | `vg-textarea` 文本域 |
| `tpl_field_select` | `vg-dropdowns-modules` 下拉选择 |
| `tpl_field_upload` | 头像/封面上传 |
| `tpl_form_section` | `vg-drawers-module` + `vg-tabs` + 字段列表 |
| `tpl_form_actions` | 提交/取消按钮 |
| `tpl_drawer_form` | `vg-drawers-container` 编辑抽屉 |

## 用法

```ts
import { tpl_drawer_form, tpl_form_actions, tpl_form_section } from "@funxdata/template/uicomps";

const body = tpl.renderString(tpl_form_section, {
  title: "基本信息",
  fields: [
    { label: "分组名称", input: tpl.renderString(tpl_field_input, { name: "name", placeholder: "输入名称" }) },
    { label: "描述", input: tpl.renderString(tpl_field_textarea, { name: "desc" }) },
  ],
});

const actions = tpl.renderString(tpl_form_actions, { submitText: "添加" });
const drawer = tpl.renderString(tpl_drawer_form, { title: "添加分组", body, actions });
```

## 效果

```html
<ul class="p-20">
  <li class="row align-center mb-20">
    <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right">分组名称</div>
    <div class="vg-input input-size-lg flex1"><input placeholder="输入名称"></div>
    <div class="w-105 ml-20"></div>
  </li>
  <li class="row align-center mb-20">
    <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right">描述</div>
    <div class="vg-textarea"><textarea rows="4" class="vg-textarea-value" placeholder="输入描述"></textarea></div>
    <div class="w-105 ml-20"></div>
  </li>
</ul>
```

点击代码块上方的「预览」按钮查看表单字段效果。
