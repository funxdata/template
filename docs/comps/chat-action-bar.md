# chat-action-bar 操作栏

`comps/chat/message/action-bar.ts` 提供 `tpl_chat_action_bar`：复制、重新生成、点赞、点踩、更多。

## 效果

```html
<div class="tpl-chat-action-bar flex items-center gap-2">
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="copy" aria-label="复制"><i class="vg-icon icon-file-info"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="regenerate" aria-label="重新生成"><i class="vg-icon icon-arrow-up"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="like" aria-label="有帮助"><i class="vg-icon icon-star"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="dislike" aria-label="没帮助"><i class="vg-icon icon-close"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="more" aria-label="更多"><i class="vg-icon icon-dots"></i></button>
</div>
```

点击代码块上方的「预览」按钮查看操作栏；预览中点赞/点踩有颜色反馈。
