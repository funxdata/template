/** tpl_chat_suggestions */
export const tpl_chat_suggestions = `
<div class="tpl-chat-suggestions flex flex-wrap gap-2">
  <% ;(it.items || []).forEach(function(suggestion){ %>
    <button class="vg-btn btn-size-sm" type="button"
            data-chat-action="suggestion"
            data-chat-suggestion="<%= suggestion.prompt || suggestion.title %>">
      <% if (suggestion.icon) { %><i class="vg-icon <%= suggestion.icon %> mr-4" aria-hidden="true"></i><% } %>
      <%= suggestion.title %>
    </button>
  <% }) %>
</div>
`;
