// 通用状态模板：页面加载中、页面加载失败、行内提示。
// 只输出 class 与语义属性，视觉样式由 funxdata/stylesheet 提供。

/** 页面加载中：spinner + 文案。接收 { title?, description? } */
export const tpl_page_loading = `
<div class="tpl-state tpl-state-loading" role="status" aria-live="polite">
  <span class="tpl-state-spinner" aria-hidden="true"></span>
  <p class="tpl-state-title"><%= it.title || '加载中…' %></p>
  <% if (it.description) { %>
    <p class="tpl-state-desc"><%= it.description %></p>
  <% } %>
</div>
`;

/** 页面加载失败：错误图标 + 文案 + 可选操作。接收 { title?, description?, icon?, action? } */
export const tpl_page_error = `
<div class="tpl-state tpl-state-error" role="alert">
  <i class="vg-icon <%= it.icon || 'icon-tip' %> tpl-state-icon" aria-hidden="true"></i>
  <p class="tpl-state-title"><%= it.title || '加载失败' %></p>
  <% if (it.description) { %>
    <p class="tpl-state-desc"><%= it.description %></p>
  <% } %>
  <% if (it.action) { %>
    <%~ include("tpl_action", it.action) %>
  <% } %>
</div>
`;

/**
 * 行内提示：error / warn / info / success。
 * 接收 { variant?, icon?, title?, message? }；`variant: "error"` 时输出 role="alert"。
 */
export const tpl_alert = `
<div class="tpl-alert tpl-alert-<%= it.variant || 'info' %>" role="<%= it.variant === 'error' ? 'alert' : 'status' %>">
  <i class="vg-icon <%= it.icon || 'icon-tip' %> tpl-alert-icon" aria-hidden="true"></i>
  <div class="tpl-alert-body">
    <% if (it.title) { %><p class="tpl-alert-title"><%= it.title %></p><% } %>
    <% if (it.message) { %><p class="tpl-alert-desc"><%= it.message %></p><% } %>
  </div>
</div>
`;
