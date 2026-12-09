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
    <span class="font-medium" data-chat-thread-title>设计一个聊天页</span>
    <span class="font-size-12 text-muted-foreground">Fable 5.1</span>
  </div>
  <div class="flex items-center gap-2">
    <div class="vg-dropdowns-modules">
      <div class="vg-dropdowns-title">
        <button class="vg-btn btn-size-sm" type="button"><span>Fable 5.1</span><i class="vg-icon icon-down" aria-hidden="true"></i></button>
      </div>
      <ul class="vg-dropdowns-content hide">
        <li class="vg-dropdowns-li" data-model="fable-51"><span>Fable 5.1</span></li>
        <li class="vg-dropdowns-li" data-model="fable-50"><span>Fable 5.0</span></li>
      </ul>
    </div>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="thread-settings" aria-label="对话设置" aria-expanded="false"><i class="vg-icon icon-setting-horizontal" aria-hidden="true"></i></button>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="thread-more" aria-label="更多" aria-expanded="false"><i class="vg-icon icon-dots" aria-hidden="true"></i></button>
  </div>
</header>
```

点击代码块上方的「预览」按钮查看线程头部；模型下拉可切换模型，
设置/更多按钮会切换 `aria-expanded` 展开态。
