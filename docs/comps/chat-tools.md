# chat-tools 工具、推理与来源

`comps/chat/message/` 中与工具调用、推理过程和引用来源相关的模块索引。

## 子模块

- [`chat-tool-call.md`](./chat-tool-call.md)：工具名称、状态、参数、结果与耗时
- [`chat-reasoning.md`](./chat-reasoning.md)：可折叠的思维链
- [`chat-sources.md`](./chat-sources.md)：引用来源

## 效果

```html
<div class="flex flex-col gap-2">
  <details class="tpl-chat-reasoning p-2 border rounded-lg" open>
    <summary class="flex items-center gap-2 text-sm text-muted-foreground"><i class="vg-icon icon-tip"></i><span>思考过程</span><span>(2s)</span></summary>
    <p class="text-sm mt-2">先确认线程、消息、输入区三层。</p>
  </details>
  <div class="tpl-chat-tool-call p-2 border rounded-lg">
    <div class="flex items-center justify-between"><div class="flex items-center gap-2"><i class="vg-icon icon-setting-horizontal"></i><span class="text-sm font-medium">search_docs</span></div><span class="font-size-12 text-muted-foreground">已完成 · 320ms</span></div>
    <p class="text-sm mt-2">找到 3 条相关文档。</p>
  </div>
  <div class="tpl-chat-sources p-2 border rounded-lg"><p class="text-sm font-medium">引用来源</p><a class="text-sm" href="#">1. Piksel UI Thread</a></div>
</div>
```

点击代码块上方的「预览」按钮查看工具、推理和来源的组合。
