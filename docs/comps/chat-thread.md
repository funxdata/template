# chat-thread 聊天线程

`comps/chat/thread/index.ts` 提供 `tpl_chat_thread`：侧栏会话列表 + 线程头部 + 消息流 + 输入区。

## 子模块

- [`chat-thread-header.md`](./chat-thread-header.md)：线程头部
- [`chat-thread-list.md`](./chat-thread-list.md)：会话列表
- [`chat-thread-list-item.md`](./chat-thread-list-item.md)：会话项
- [`chat-welcome.md`](./chat-welcome.md)：欢迎页

## 插槽

`tpl_chat_thread` 支持命名插槽，每个插槽可以是 `{ html }` 或 `{ tpl, data }`：

| 插槽 | 默认数据 | 作用 |
| --- | --- | --- |
| `threadList` | 外层 `it` | 替换左侧会话列表，可读取 `it.threads` |
| `header` | 外层 `it` | 替换线程头部，可读取 `it.header` |
| `message` | 单条 `message` | 替换单条消息，`slot.data` 可覆盖；支持 `{ html }` 与 `{ tpl }` |
| `welcome` | 外层 `it` | 替换空消息时的欢迎页，可读取 `it.welcome` |
| `composer` | 外层 `it` | 替换底部输入区；富文本编辑器可以在这里接入，可读取 `it.composer` |

数据优先级：`slot.html` > `slot.data` > 默认数据（`threadList` / `header` /
`welcome` / `composer` 用外层 `it`，`message` 用当前消息）。

```ts
const html = tpl.renderString(tpl_chat_thread, {
  title: "设计聊天页",
  threads: [],
  messages: [],
  slots: {
    // 不传 data 时，插槽模板拿到的 it 就是外层页面数据
    header: { tpl: "my_header" },
    composer: { tpl: "my_composer", data: { placeholder: "富文本输入…" } },
  },
});
```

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
