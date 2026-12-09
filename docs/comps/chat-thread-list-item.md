# chat-thread-list-item 会话项

`comps/chat/thread/list-item.ts` 提供 `tpl_chat_thread_list_item`：标题、时间、选中态与未读状态。

## 数据

| 字段 | 说明 |
| --- | --- |
| `id` | 会话 id |
| `title` | 会话标题 |
| `time` | 时间 |
| `active` | 当前选中 |
| `unread` | 未读标记 |

## 效果

```html
<button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg bg-gray-50" aria-current="page">
  <span class="text-sm">设计一个聊天页</span>
  <span class="font-size-12 text-muted-foreground">2m</span>
</button>
```

点击代码块上方的「预览」按钮查看会话项。
