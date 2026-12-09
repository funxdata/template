/** tpl_chat_edit_composer */
export const tpl_chat_edit_composer = `
<div class="tpl-chat-edit-composer flex flex-col gap-2 p-2 border rounded-lg" data-chat-edit-composer>
  <textarea class="vg-textarea-value" rows="3" aria-label="编辑消息" data-chat-edit-input><%= it.value || '' %></textarea>
  <% if (it.discardedReplies) { %>
    <p class="font-size-12 text-muted-foreground">保存后将丢弃 <%= it.discardedReplies %> 条回复</p>
  <% } %>
  <div class="flex justify-end gap-2">
    <button class="vg-btn btn-size-sm" type="button" data-chat-action="cancel-edit">取消</button>
    <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="save-edit">保存</button>
  </div>
</div>
`;
