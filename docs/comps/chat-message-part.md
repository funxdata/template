# chat-message-part 消息片段

`comps/chat/message/part.ts` 提供 `tpl_chat_message_part`：文本、代码、图片、文件、工具、推理、来源。

## 类型

| `type` | 说明 |
| --- | --- |
| `text` | 普通文本 |
| `code` | 代码块 |
| `image` | 图片 |
| `file` | 附件 |
| `tool` | 工具调用 |
| `reasoning` | 推理过程 |
| `sources` | 引用来源 |

## 效果

```html
<div class="flex flex-col gap-2 p-3 border rounded-lg">
  <p class="text-sm">可以从线程、消息、输入区三部分设计。</p>
  <pre class="p-2 rounded-lg bg-gray-50 text-sm"><code>const runtime = createRuntime();</code></pre>
  <div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg"><i class="vg-icon icon-file-info"></i><span class="text-sm">spec.pdf · 1.2 MB</span></div>
</div>
```

点击代码块上方的「预览」按钮查看消息片段组合。
