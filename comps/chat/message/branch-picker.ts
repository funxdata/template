/** tpl_chat_branch_picker */
export const tpl_chat_branch_picker = `
<div class="tpl-chat-branch-picker flex items-center gap-2 font-size-12 text-muted-foreground">
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="branch-prev" aria-label="上一条">‹</button>
  <span><%= (it.index || 0) + 1 %> / <%= it.count || 1 %></span>
  <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="branch-next" aria-label="下一条">›</button>
</div>
`;
