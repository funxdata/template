# chat-sources 引用来源

`comps/chat/message/sources.ts` 提供 `tpl_chat_sources`：来源标题、链接与摘要。

## 数据

| 字段 | 说明 |
| --- | --- |
| `title` | 来源标题 |
| `url` | 链接 |
| `snippet` | 摘要 |

## 效果

```html
<div class="tpl-chat-sources p-2 border rounded-lg" data-chat-sources>
  <p class="text-sm font-medium">引用来源</p>
  <ol class="flex flex-col gap-2 mt-2">
    <li class="text-sm"><a href="#" target="_blank" rel="noreferrer">1. Piksel UI Thread</a><p class="font-size-12 text-muted-foreground">线程原语与消息片段。</p></li>
    <li class="text-sm"><a href="#" target="_blank" rel="noreferrer">2. Piksel UI Composer</a><p class="font-size-12 text-muted-foreground">输入区附件与模型选择。</p></li>
  </ol>
</div>
```

点击代码块上方的「预览」按钮查看引用来源；条目链接在新标签页打开。
