/** tpl_chat_welcome */
export const tpl_chat_welcome = `
<div class="tpl-chat-welcome flex flex-col items-center justify-center gap-2 p-4 text-center">
  <i class="vg-icon <%= it.icon || 'icon-tip' %> font-size-24" aria-hidden="true"></i>
  <p class="font-medium"><%= it.title || '开始新的对话' %></p>
  <% if (it.description) { %><p class="text-sm text-muted-foreground"><%= it.description %></p><% } %>
  <% if (it.suggestions && it.suggestions.length) { %>
    <%~ include("tpl_chat_suggestions", { items: it.suggestions }) %>
  <% } %>
</div>
`;
