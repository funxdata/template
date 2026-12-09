/** tpl_chat_error */
export const tpl_chat_error = `
<div class="tpl-chat-error p-2 border rounded-lg" role="alert">
  <div class="flex items-center gap-2">
    <i class="vg-icon icon-tip" aria-hidden="true"></i>
    <span class="text-sm"><%= it.message || '生成失败，请重试。' %></span>
  </div>
  <button class="vg-btn btn-size-sm mt-2" type="button" data-chat-action="retry">重试</button>
</div>
`;
