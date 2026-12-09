# chat-message 消息

`comps/chat/message/index.ts` 提供 `tpl_chat_message`：用户 / 助手 / 系统消息，
包含头像、名称、时间、消息片段、附件、操作栏和分支。

## 子模块

- [`chat-message-part.md`](./chat-message-part.md)：文本、代码、图片、文件等片段
- [`chat-action-bar.md`](./chat-action-bar.md)：复制、重新生成、点赞、点踩
- [`chat-branch-picker.md`](./chat-branch-picker.md)：多版本回复切换
- [`chat-attachment.md`](./chat-attachment.md)：附件卡片
- [`chat-edit-composer.md`](./chat-edit-composer.md)：编辑消息
- [`chat-error.md`](./chat-error.md)：错误状态
- [`chat-loading.md`](./chat-loading.md)：加载 / 思考中
- [`chat-reasoning.md`](./chat-reasoning.md)：推理过程
- [`chat-tool-call.md`](./chat-tool-call.md)：工具调用
- [`chat-sources.md`](./chat-sources.md)：引用来源

## 效果

```html
<div class="flex flex-col gap-3">
  <div class="flex justify-end">
    <article class="tpl-chat-message flex flex-col gap-2">
      <div class="flex items-center gap-2 justify-end"><span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">U</span></span><span class="text-sm font-medium">你</span></div>
      <div class="p-3 rounded-xl bg-gray-50 text-sm">帮我设计一个带工具调用的聊天页。</div>
    </article>
  </div>
  <div class="flex justify-start">
    <article class="tpl-chat-message flex flex-col gap-2">
      <div class="flex items-center gap-2"><span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">AI</span></span><span class="text-sm font-medium">助手</span></div>
      <div class="p-3 rounded-xl border text-sm">可以拆成线程、消息和输入区。</div>
      <div class="tpl-chat-action-bar flex items-center gap-2"><button class="vg-btn btn-icons btn-size-sm"><i class="vg-icon icon-copy"></i></button><button class="vg-btn btn-icons btn-size-sm"><i class="vg-icon icon-anew"></i></button></div>
    </article>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看消息结构：助手消息带复制/重新生成/点赞/点踩/更多，
用户消息带编辑与复制，编辑保存后写回气泡。
