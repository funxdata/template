# dialog 对话框

`comps/feedback/dialog/` 提供提示、确认、多字段表单模板，以及等待用户操作的 `openDialog()`。

## 模板

| 名称 | 说明 |
| --- | --- |
| `tpl_dialog_alert` | 仅一个确认按钮 |
| `tpl_dialog_confirm` | 确认 + 取消，`danger` 时确认按钮为错误色 |
| `tpl_dialog_form` | 多字段表单（`fields` 数组） |
| `tpl_dialog_input` | 单输入别名，内部 include `tpl_dialog_form` |
| `openDialog(node, options)` | 渲染并等待用户操作，返回 `{ confirmed, values }` |

## 用法

```ts
import { openDialog } from "@funxdata/template/uicomps";

const result = await openDialog(document.getElementById("popup")!, {
  title: "重命名",
  fields: [{ name: "name", label: "名称", value: "旧名称" }],
});

if (result.confirmed) console.log(result.values.name);
```

`openDialog` 会聚焦第一个输入框，支持 `Escape` 关闭、点击遮罩关闭，
关闭前读取所有 `[data-field]` 下的 input 值。

## 效果

```html
<div class="vg-dialog-box dialog-size-md">
  <div class="vg-dialog">
    <div class="vg-dialog-header">
      <span>删除确认</span>
      <i class="vg-icon icon-close" aria-label="关闭"></i>
    </div>
    <div class="vg-dialog-body">删除后不可恢复，确定继续吗？</div>
    <div class="vg-dialog-footer">
      <button class="vg-btn">取消</button>
      <button class="vg-btn btn-type-error">删除</button>
    </div>
  </div>
</div>
```

## 从下游对话框迁移

旧项目通常维护自己的 `dialog_alert_tpl` / `dialog_confirm_tpl` / `dialog_input_tpl`，
并用字符串替换占位符：

```ts
const html = dialog_alert_tpl
  .replace("<%=it.title%>", title)
  .replace("<%=it.message%>", message);
```

迁移到 template：

| 旧写法 | 新写法 |
| --- | --- |
| `#define` / `#cancel` 按钮 | `data-dialog-action="confirm"` / `"cancel"` |
| `<%=it.title%>` 字符串替换 | `renderString(tpl_dialog_alert, { title, message })` 或 `openDialog()` |
| 手写 `btn-type-error` | `danger: true`（`tpl_dialog_confirm` 自动输出错误色） |
| 本地 `dialog_input_tpl` | `tpl_dialog_input`，内部 include `tpl_dialog_form` |
| 手动读取输入框 | `openDialog()` 返回的 `values`，或读取 `[data-field]` 下的 input |

最小示例：

```ts
import { openDialog } from "@funxdata/template/uicomps";
import { registerTemplateSet } from "@funxdata/template/templates";

// tpl_dialog_input 依赖 tpl_dialog_form，registerTemplateSet 会自动补齐
registerTemplateSet(tpl, ["tpl_dialog_input"]);

const result = await openDialog(document.getElementById("popup")!, {
  title: "重命名",
  fields: [{ name: "name", label: "名称", value: "旧名称" }],
});

if (result.confirmed) {
  console.log(result.values.name);
}
```

`openDialog()` 的行为：

- 打开后聚焦并选中第一个输入框；
- `Escape` 关闭，返回 `confirmed: false`；
- `closeOnMask` 默认 `true`；
- 关闭前读取所有 `[data-field]` 下的 input 值；
- 返回值 `{ confirmed, values }`。

如果只需要渲染 HTML、不等待用户操作，直接用
`tpl.renderString(tpl_dialog_confirm, data)`；不要再用 `.replace` 替换
`<%= ... %>`，原因见 [`../guide/style-binding.md`](../guide/style-binding.md#6-禁止用-replace-渲染模板)。
