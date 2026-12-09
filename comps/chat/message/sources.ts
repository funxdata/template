/** tpl_chat_sources */
export const tpl_chat_sources = `
<div class="tpl-chat-sources p-2 border rounded-lg">
  <p class="text-sm font-medium">引用来源</p>
  <ol class="flex flex-col gap-2 mt-2">
    <% ;(it.sources || []).forEach(function(source, index){ %>
      <li class="text-sm">
        <a href="<%= source.url || '#' %>"><%= index + 1 %>. <%= source.title %></a>
        <% if (source.snippet) { %><p class="font-size-12 text-muted-foreground"><%= source.snippet %></p><% } %>
      </li>
    <% }) %>
  </ol>
</div>
`;
