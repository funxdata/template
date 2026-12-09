# message 提示

`comps/feedback/message/` 提供提示条模板 `tpl_message` 与全局提示行为
`message.success` / `error` / `info`。

## 模板

```ts
import { tpl_message } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_message, {
  text: "保存成功",
  type: "success",
  size: "lg",
});
```

| 字段 | 说明 |
| --- | --- |
| `text` | 提示文字 |
| `type` | `success` / `warn` / `error` / `info` |
| `size` | 传 `lg` 时追加 `message-size-lg` |

## 行为

```ts
import { message } from "@funxdata/template/uicomps";

message.success("保存成功");
message.error("删除失败", 5000);
message.info("已切换到素材库");
```

提示条挂载到 `#message-dialog`，class 为 `vg-message message-<type>`，
默认 3000ms 后自动移除。

## 效果

```html
<div class="vg-message message-success">保存成功</div>
<div class="vg-message message-warn">注意容量</div>
<div class="vg-message message-error">删除失败</div>
<div class="vg-message message-info">已切换到素材库</div>
```
