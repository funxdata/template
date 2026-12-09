# chat-thread 聊天线程

`comps/chat/thread/index.ts` 提供 `tpl_chat_thread`：侧栏会话列表 + 线程头部 + 消息流 + 输入区。

## 子模块

- [`chat-thread-header.md`](./chat-thread-header.md)：线程头部
- [`chat-thread-list.md`](./chat-thread-list.md)：会话列表
- [`chat-thread-list-item.md`](./chat-thread-list-item.md)：会话项
- [`chat-welcome.md`](./chat-welcome.md)：欢迎页

## 效果

```html
<div class="tpl-chat-thread flex bg-background border rounded-lg">
  <aside class="tpl-chat-thread-list flex flex-col gap-2 p-3 border">
    <div class="flex items-center justify-between"><span class="font-medium">对话</span><button class="vg-btn btn-icons btn-size-sm"><i class="vg-icon icon-plus"></i></button></div>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg bg-gray-50"><span class="text-sm">设计一个聊天页</span><span class="font-size-12 text-muted-foreground">2m</span></button>
  </aside>
  <section class="flex flex-col flex-1">
    <header class="tpl-chat-thread-header flex items-center justify-between p-3 border"><span class="font-medium">设计一个聊天页</span><span class="font-size-12 text-muted-foreground">Fable 5.1</span></header>
    <div class="flex flex-col gap-2 p-3">
      <div class="flex justify-end"><article class="tpl-chat-message p-3 rounded-xl bg-gray-50 text-sm">帮我设计聊天页</article></div>
      <div class="flex justify-start"><article class="tpl-chat-message p-3 rounded-xl border text-sm">可以拆成线程、消息和输入区。</article></div>
    </div>
    <div class="tpl-chat-composer p-3 border"><div class="p-3 border rounded-xl text-sm text-muted-foreground">输入消息…</div></div>
  </section>
</div>
```

点击代码块上方的「预览」按钮查看完整线程布局。
