/** tpl_chat_confirm */
export const tpl_chat_confirm = `
<% var status = it.status || 'pending'; %>
<div class="tpl-chat-confirm" data-chat-confirm data-status="<%= status %>"<% if (it.id) { %> data-confirm-id="<%= it.id %>"<% } %><% if (it.danger) { %> data-danger="true"<% } %> role="group" aria-label="<%= it.title || '需要确认' %>">
  <div class="tpl-chat-confirm-head">
    <i class="vg-icon <%= it.icon || 'icon-tip' %> tpl-chat-confirm-icon" aria-hidden="true"></i>
    <div class="tpl-chat-confirm-text">
      <p class="tpl-chat-confirm-title"><%= it.title || '需要你的确认' %></p>
      <% if (it.description) { %><p class="tpl-chat-confirm-desc"><%= it.description %></p><% } %>
    </div>
  </div>
  <% if (it.detail) { %>
    <div class="tpl-chat-confirm-detail">
      <% if (it.detailLabel) { %><span class="tpl-chat-confirm-detail-label"><%= it.detailLabel %></span><% } %>
      <pre class="tpl-chat-confirm-code"><code><%= it.detail %></code></pre>
    </div>
  <% } %>
  <div class="tpl-chat-confirm-actions">
    <% if (status === 'pending') { %>
      <button class="vg-btn btn-size-sm" type="button" data-chat-action="confirm-deny"><%= it.cancelText || '取消' %></button>
      <button class="vg-btn <%= it.danger ? 'btn-type-error' : 'btn-type-brand' %> btn-size-sm" type="button" data-chat-action="confirm-approve"><%= it.confirmText || (it.danger ? '确认' : '允许') %></button>
    <% } else if (status === 'approved') { %>
      <span class="tpl-chat-confirm-status" data-chat-confirm-status><%= it.approvedText || '已允许' %></span>
    <% } else { %>
      <span class="tpl-chat-confirm-status" data-chat-confirm-status><%= it.deniedText || '已拒绝' %></span>
    <% } %>
  </div>
</div>
`;
