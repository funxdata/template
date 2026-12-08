# form 表单页

`template/form/index.ts` 提供 `form_tpl`：编辑抽屉 + 分组字段 + 底部操作，
直接复用 `tpl_drawer_form`、`tpl_form_section`、`tpl_form_actions`。

## 数据

```ts
{
  title: string;
  sections?: Array<{ title: string; fields: Array<Record<string, unknown>> }>;
  submitText?: string;
  cancelText?: string;
}
```

`fields` 中的每一项交给 `tpl_field` 渲染，通常包含 `label` 与已渲染的 `input`。

## 用法

```ts
import { form_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(form_tpl, {
  title: "添加门店",
  submitText: "添加",
  sections: [{
    title: "基本信息",
    fields: [
      { label: "门店名称", input: tpl.renderString("tpl_field_input", { name: "name" }) },
      { label: "备注", input: tpl.renderString("tpl_field_textarea", { name: "desc" }) },
    ],
  }],
});
```

## 效果

```html
<ul class="p-20">
  <li class="row align-center mb-20">
    <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right">门店名称</div>
    <div class="vg-input input-size-lg flex1"><input placeholder="输入名称"></div>
    <div class="w-105 ml-20"></div>
  </li>
  <li class="row align-center mb-20">
    <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right">备注</div>
    <div class="vg-textarea"><textarea rows="4" class="vg-textarea-value" placeholder="输入备注"></textarea></div>
    <div class="w-105 ml-20"></div>
  </li>
</ul>
```

点击代码块上方的「预览」按钮查看表单字段效果。
