# chat-thread-header 线程头部

`comps/chat/thread/header.ts` 提供 `tpl_chat_thread_header`：标题、副标题、模型选择、设置与更多。

## 数据

| 字段 | 说明 |
| --- | --- |
| `title` | 线程标题 |
| `subtitle` | 副标题 / 模型名 |
| `model` | `tpl_chat_model_selector` 的数据 |

## 效果

```html
<header class="tpl-chat-thread-header flex items-center justify-between p-3 border rounded-lg">
  <div class="flex items-center gap-2">
    <span class="font-medium">设计一个聊天页</span>
    <span class="font-size-12 text-muted-foreground">Fable 5.1</span>
  </div>
  <div class="flex items-center gap-2">
    <button class="vg-btn btn-size-sm">Fable 5.1 <i class="vg-icon icon-down"></i></button>
    <button class="vg-btn btn-icons btn-size-sm" aria-label="对话设置"><i class="vg-icon icon-setting-horizontal"></i></button>
    <button class="vg-btn btn-icons btn-size-sm" aria-label="更多"><i class="vg-icon icon-dots"></i></button>
  </div>
</header>
```

点击代码块上方的「预览」按钮查看线程头部。
