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
