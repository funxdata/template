/** tpl_chat_tool_call */
export const tpl_chat_tool_call = `
<div class="tpl-chat-tool-call p-2 border rounded-lg" data-status="<%= it.status || 'success' %>">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <i class="vg-icon icon-setting-horizontal" aria-hidden="true"></i>
      <span class="text-sm font-medium"><%= it.name %></span>
    </div>
    <span class="font-size-12 text-muted-foreground">
      <%= it.status === 'running' ? '运行中…' : it.status === 'error' ? '失败' : '已完成' %>
      <% if (it.duration) { %> · <%= it.duration %><% } %>
    </span>
  </div>
  <% if (it.args) { %>
    <pre class="text-sm mt-2"><code><%= it.args %></code></pre>
  <% } %>
  <% if (it.result) { %>
    <div class="text-sm mt-2"><%~ it.result %></div>
  <% } %>
</div>
`;
