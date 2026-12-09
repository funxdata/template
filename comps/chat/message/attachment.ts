/** tpl_chat_attachment */
export const tpl_chat_attachment = `
<div class="tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg">
  <i class="vg-icon <%= it.kind === 'image' ? 'icon-image' : it.kind === 'audio' ? 'icon-microphone' : 'icon-file-info' %>" aria-hidden="true"></i>
  <div class="flex flex-col">
    <span class="text-sm"><%= it.name %></span>
    <% if (it.size) { %><span class="font-size-12 text-muted-foreground"><%= it.size %></span><% } %>
  </div>
</div>
`;
