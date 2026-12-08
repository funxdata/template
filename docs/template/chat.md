# chat 聊天页

`template/chat/index.ts` 提供 `chattpl`：侧栏 + 消息区 + 输入区，沿用
`comps/chat` 与 `comps/chat-input` 的结构，样式由 `funxchat.css` 提供。

## 用法

```ts
import { chattpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(chattpl, {
  title: "对话",
  messages: [],
});
```

## 组合

- 侧栏：`aside_header` / `aside_body` / `aside_footer`
- 消息区：`screen_header` / `screen_body` / `screen_footer`
- 输入区：`chatinput_tpl`

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">对话</p>
    <p class="vg-card-text">侧栏 + 消息区 + 输入区，样式由 funxchat.css 提供。</p>
    <div class="vg-input input-size-md">
      <input placeholder="输入消息…" />
    </div>
    <button class="vg-btn btn-type-brand">发送</button>
  </div>
</div>
```
