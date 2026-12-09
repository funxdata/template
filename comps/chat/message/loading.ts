/** tpl_chat_loading */
export const tpl_chat_loading = `
<div class="tpl-chat-loading flex items-center gap-2 p-2 text-sm text-muted-foreground">
  <i class="vg-icon icon-anew icon-spin" aria-hidden="true"></i>
  <span><%= it.text || '正在思考…' %></span>
</div>
`;
