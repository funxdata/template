# chat-thread-list 会话列表

`comps/chat/thread/list.ts` 提供 `tpl_chat_thread_list`：新建、搜索和历史会话列表。

## 数据

| 字段 | 说明 |
| --- | --- |
| `items` | `ChatThread[]`，由 `tpl_chat_thread_list_item` 渲染 |

## 效果

```html
<aside class="tpl-chat-thread-list flex flex-col gap-2 p-3 bg-background border rounded-lg">
  <div class="flex items-center justify-between">
    <span class="font-medium">对话</span>
    <button class="vg-btn btn-icons btn-size-sm" aria-label="新建对话"><i class="vg-icon icon-plus"></i></button>
  </div>
  <input class="vg-input input-size-sm" placeholder="搜索对话">
  <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg bg-gray-50"><span class="text-sm">设计一个聊天页</span><span class="font-size-12 text-muted-foreground">2m</span></button>
  <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg"><span class="text-sm">工具调用卡片</span><span class="font-size-12 text-muted-foreground">1h</span></button>
</aside>
```

点击代码块上方的「预览」按钮查看会话列表。
