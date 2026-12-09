/** tpl_chat_action_bar */
export const tpl_chat_action_bar = `
<div class="tpl-chat-action-bar flex items-center gap-2">
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="copy" aria-label="复制">
    <i class="vg-icon icon-file-info" aria-hidden="true"></i>
  </button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="regenerate" aria-label="重新生成">
    <i class="vg-icon icon-arrow-up" aria-hidden="true"></i>
  </button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="like" aria-label="有帮助">
    <i class="vg-icon icon-star" aria-hidden="true"></i>
  </button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="dislike" aria-label="没帮助">
    <i class="vg-icon icon-close" aria-hidden="true"></i>
  </button>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="more" aria-label="更多">
    <i class="vg-icon icon-dots" aria-hidden="true"></i>
  </button>
</div>
`;
