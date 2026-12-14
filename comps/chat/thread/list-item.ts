/** tpl_chat_thread_list_item */
export const tpl_chat_thread_list_item = `
<button class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg text-left w-100%<%= it.active ? ' is-active' : '' %>"
        type="button"
        data-thread-id="<%= it.id %>"
        <% if (it.active) { %>aria-current="page"<% } %>>
  <span class="text-sm text-overflow"><%= it.title %></span>
  <span class="font-size-12 text-muted-foreground"><%= it.time || '' %></span>
</button>
`;
