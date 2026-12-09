/** tpl_chat_reasoning */
export const tpl_chat_reasoning = `
<details class="tpl-chat-reasoning p-2 border rounded-lg"<%= it.open ? ' open' : '' %>>
  <summary class="flex items-center gap-2 text-sm text-muted-foreground">
    <i class="vg-icon icon-tip" aria-hidden="true"></i>
    <span><%= it.title || '思考过程' %></span>
    <% if (it.duration) { %><span>(<%= it.duration %>)</span><% } %>
  </summary>
  <div class="text-sm mt-2"><%~ it.content %></div>
</details>
`;
