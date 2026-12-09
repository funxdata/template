# chat-action-bar 操作栏

`comps/chat/message/action-bar.ts` 提供 `tpl_chat_action_bar`：复制、重新生成、点赞、点踩、更多。

## 效果

```html
<div class="tpl-chat-action-bar flex items-center gap-2">
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="copy" aria-label="复制"><i class="vg-icon icon-copy" aria-hidden="true"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="regenerate" aria-label="重新生成"><i class="vg-icon icon-anew" aria-hidden="true"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="like" aria-label="有帮助" aria-pressed="false"><i class="vg-icon icon-thumb-up" aria-hidden="true"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="dislike" aria-label="没帮助" aria-pressed="false"><i class="vg-icon icon-thumb-down" aria-hidden="true"></i></button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="more" aria-label="更多" aria-expanded="false"><i class="vg-icon icon-dots" aria-hidden="true"></i></button>
</div>
```

点击代码块上方的「预览」按钮查看操作栏：复制会写入剪贴板并短暂提示「已复制」；
点赞/点踩互斥并保留颜色反馈；重新生成会显示加载项；更多切换展开态。
