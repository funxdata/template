# chat-tool-call 工具调用

`comps/chat/message/tool-call.ts` 提供 `tpl_chat_tool_call`：工具名称、状态、参数、结果与耗时。

## 数据

| 字段 | 说明 |
| --- | --- |
| `name` | 工具名 |
| `status` | `running` / `success` / `error` |
| `args` | 参数文本 |
| `result` | 结果 HTML |
| `duration` | 耗时 |

## 效果

```html
<div class="tpl-chat-tool-call p-2 border rounded-lg" data-status="success">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2"><i class="vg-icon icon-setting-horizontal"></i><span class="text-sm font-medium">search_docs</span></div>
    <span class="font-size-12 text-muted-foreground">已完成 · 320ms</span>
  </div>
  <pre class="text-sm mt-2"><code>{"q":"chat thread"}</code></pre>
  <p class="text-sm mt-2">找到 3 条相关文档。</p>
</div>
```

点击代码块上方的「预览」按钮查看工具调用卡片。
