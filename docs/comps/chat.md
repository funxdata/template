# chat 聊天

`comps/chat/` 提供聊天侧栏与消息区的头/体/底模板，聊天页样式由
`funxchat.css` 提供。

## 导出

| 模板 | 说明 |
| --- | --- |
| `aside_header` / `aside_body` / `aside_footer` | 聊天侧栏头部、会话列表、底部 |
| `screen_header` / `screen_body` / `screen_footer` | 消息区头部、消息流、输入区 |

## 用法

```ts
import { aside_header, screen_body } from "@funxdata/template/uicomps";

const header = tpl.renderString(aside_header, { title: "对话" });
const messages = tpl.renderString(screen_body, { messages: [] });
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">对话</p>
    <p class="vg-card-text">消息区由 screen_* 模板组合，样式由 funxchat.css 提供。</p>
    <div class="vg-input input-size-md">
      <input placeholder="输入消息…" />
    </div>
    <button class="vg-btn btn-type-brand">发送</button>
  </div>
</div>
```
