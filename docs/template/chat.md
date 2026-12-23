# chat 聊天页

`template/chat/index.ts` 提供 `chattpl`：侧栏会话列表 + 线程消息流 + 输入区，
详细子组件由 `comps/chat` 提供，样式由 `funxchat.css` 提供。

## 数据

```ts
{
  showThreadList?: boolean;
  threads?: ChatThread[];
  header?: { title?: string; subtitle?: string; model?: ChatModel };
  messages?: ChatMessage[];
  composer?: {
    placeholder?: string;
    value?: string;
    streaming?: boolean;
    attachments?: ChatAttachment[]; // 含 image / video 附件
    model?: ChatModel;
  };
  welcome?: {
    title?: string;
    description?: string;
    icon?: string;
    suggestions?: ChatSuggestion[];
  };
  slots?: {
    threadList?: Slot;   // 默认数据为外层 it（可读 it.threads）
    header?: Slot;       // 默认数据为外层 it（可读 it.header）
    message?: Slot;      // 默认数据为单条 message，支持 { html } / { tpl, data }
    welcome?: Slot;      // 默认数据为外层 it（可读 it.welcome）
    composer?: Slot;     // 默认数据为外层 it（可读 it.composer），可替换为富文本编辑器
  };
}
```

## 用法

```ts
import { chattpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(chattpl, {
  threads: [{ id: "t1", title: "设计聊天页", time: "2m", active: true }],
  header: { title: "设计聊天页", model: { name: "Fable 5.1" } },
  messages: [
    { role: "user", content: "帮我设计聊天页" },
    { role: "assistant", content: "可以拆成线程、消息和输入区。" },
  ],
  composer: { placeholder: "输入消息…" },
});
```

## 组合

- 线程：`tpl_chat_thread`、`tpl_chat_thread_list`、`tpl_chat_thread_list_item`、`tpl_chat_thread_header`
- 消息：`tpl_chat_message`、`tpl_chat_message_part`、`tpl_chat_action_bar`、`tpl_chat_branch_picker`
- 媒体与确认：`tpl_chat_image`、`tpl_chat_images`、`tpl_chat_video`、`tpl_chat_confirm`
- 内容：`tpl_chat_attachment`、`tpl_chat_reasoning`、`tpl_chat_tool_call`、`tpl_chat_sources`
- 输入：`tpl_chat_composer`、`tpl_chat_model_selector`、`tpl_chat_suggestions`
- 状态：`tpl_chat_welcome`、`tpl_chat_error`、`tpl_chat_loading`、`tpl_chat_edit_composer`

## 效果

```html
<div class="tpl-chat-thread flex bg-background border rounded-lg">
  <aside class="tpl-chat-thread-list flex flex-col gap-2 p-3 border">
    <div class="flex items-center justify-between"><span class="font-medium">对话</span><button class="vg-btn btn-icons btn-size-sm"><i class="vg-icon icon-plus"></i></button></div>
    <button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg bg-gray-50"><span class="text-sm">设计聊天页</span><span class="font-size-12 text-muted-foreground">2m</span></button>
  </aside>
  <section class="flex flex-col flex-1">
    <header class="tpl-chat-thread-header flex items-center justify-between p-3 border"><span class="font-medium">设计聊天页</span><span class="font-size-12 text-muted-foreground">Fable 5.1</span></header>
    <div class="flex flex-col gap-2 p-3">
      <div class="flex justify-end"><article class="tpl-chat-message p-3 rounded-xl bg-gray-50 text-sm">帮我设计聊天页</article></div>
      <div class="flex justify-start"><article class="tpl-chat-message p-3 rounded-xl border text-sm">可以拆成线程、消息和输入区。</article></div>
    </div>
    <div class="tpl-chat-composer p-3 border"><div class="p-3 border rounded-xl text-sm text-muted-foreground">输入消息…</div></div>
  </section>
</div>
```

点击代码块上方的「预览」按钮查看完整聊天页布局。
