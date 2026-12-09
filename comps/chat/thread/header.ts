/** tpl_chat_thread_header */
export const tpl_chat_thread_header = `
<header class="tpl-chat-thread-header flex items-center justify-between p-3 border">
  <div class="flex items-center gap-2">
    <span class="font-medium" data-chat-thread-title><%= it.title || '新对话' %></span>
    <% if (it.subtitle) { %><span class="font-size-12 text-muted-foreground"><%= it.subtitle %></span><% } %>
  </div>
  <div class="flex items-center gap-2">
    <% if (it.model) { %><%~ include("tpl_chat_model_selector", it.model) %><% } %>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="thread-settings"
            aria-label="对话设置" aria-expanded="false">
      <i class="vg-icon icon-setting-horizontal" aria-hidden="true"></i>
    </button>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="thread-more"
            aria-label="更多" aria-expanded="false">
      <i class="vg-icon icon-dots" aria-hidden="true"></i>
    </button>
  </div>
</header>
`;
