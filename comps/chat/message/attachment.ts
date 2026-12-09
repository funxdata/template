/** tpl_chat_attachment */
export const tpl_chat_attachment = `
<div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg" data-attachment>
  <i class="vg-icon <%= it.kind === 'image' ? 'icon-photo' : it.kind === 'audio' ? 'icon-microphone' : 'icon-file-info' %>" aria-hidden="true"></i>
  <div class="flex flex-col flex1">
    <span class="text-sm"><%= it.name %></span>
    <% if (it.size) { %><span class="font-size-12 text-muted-foreground"><%= it.size %></span><% } %>
  </div>
  <% if (it.removable !== false) { %>
    <button class="vg-btn btn-icons btn-size-sm" type="button"
            data-chat-action="remove-attachment" aria-label="移除附件 <%= it.name %>">
      <i class="vg-icon icon-close" aria-hidden="true"></i>
    </button>
  <% } %>
</div>
`;
