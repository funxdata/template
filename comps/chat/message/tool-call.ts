/** tpl_chat_tool_call */
export const tpl_chat_tool_call = `
<div class="tpl-chat-tool-call p-2 border rounded-lg" data-status="<%= it.status || 'success' %>" data-tool-call>
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <i class="vg-icon icon-setting-horizontal" aria-hidden="true"></i>
      <span class="text-sm font-medium"><%= it.name %></span>
    </div>
    <div class="flex items-center gap-2">
      <span class="font-size-12 text-muted-foreground">
        <%= it.status === 'running' ? '运行中…' : it.status === 'error' ? '失败' : '已完成' %>
        <% if (it.duration) { %> · <%= it.duration %><% } %>
      </span>
      <button class="vg-btn btn-icons btn-size-sm" type="button"
              data-chat-action="toggle-tool" aria-label="展开或收起工具调用"
              aria-expanded="true">
        <i class="vg-icon icon-down" aria-hidden="true"></i>
      </button>
    </div>
  </div>
  <div data-tool-body>
    <% if (it.args) { %>
      <pre class="text-sm mt-2"><code><%= it.args %></code></pre>
    <% } %>
    <% if (it.result) { %>
      <div class="text-sm mt-2"><%~ it.result %></div>
    <% } %>
  </div>
</div>
`;
