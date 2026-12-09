/** tpl_chat_thread */
export const tpl_chat_thread = `
<div class="tpl-chat-thread flex w-100% h-100% bg-background">
  <% if (it.showThreadList !== false) { %>
    <%~ include("tpl_chat_thread_list", { items: it.threads || [] }) %>
  <% } %>
  <section class="flex flex-col flex-1">
    <%~ include("tpl_chat_thread_header", it.header || {}) %>
    <div class="flex flex-col flex-1 gap-2 p-3 overflow-y set-scrollbar" data-chat-messages aria-live="polite">
      <% if (!it.messages || !it.messages.length) { %>
        <%~ include("tpl_chat_welcome", it.welcome || {}) %>
      <% } else { %>
        <% ;it.messages.forEach(function(message){ %>
          <%~ include("tpl_chat_message", message) %>
        <% }) %>
      <% } %>
    </div>
    <%~ include("tpl_chat_composer", it.composer || {}) %>
  </section>
</div>
`;
