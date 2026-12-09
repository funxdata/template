# chat-input 聊天输入区

`comps/chat/input/tpl.ts` 提供 `chatinput_tpl`：文件区 + 可编辑输入 + 操作按钮。

## 用法

```ts
import { chatinput_tpl } from "@funxdata/template/uicomps";

const input = tpl.renderString(chatinput_tpl, {
  placeholder: "输入消息…",
});
```

## 数据

| 字段 | 说明 |
| --- | --- |
| `placeholder` | 输入提示 |
| `value` | 已输入内容 |
| `actions` | 右侧操作按钮 |

## 效果

```html
<div class="vg-input input-size-md">
  <input placeholder="输入消息…" />
</div>
<button class="vg-btn btn-type-brand">发送</button>
```
