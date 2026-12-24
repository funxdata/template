/**
 * 插件市场业务模板（由 dytescn/ui plugins_ui 迁移而来）。
 */

/** 插件 / 软件卡片：已安装标记、更多操作菜单与版本提示。默认 `lg` 大号尺寸。 */
export const tpl_plugin_card = `
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<% var defaultSize = it.size || 'lg'; %>
<% it.lists.forEach(function(row){ %>
  <% var size = row.size || defaultSize; %>
  <div class="tpl-card plugin-card<%= row.installed ? ' is-installed' : '' %><%= cardSizeCls(size) %>" data-id="<%= row.uuid %>" data-uuid="<%= row.uuid %>">
    <div class="tpl-card-tools">
      <div class="vg-dropdowns">
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="menu" title="更多">
          <i class="vg-icon icon-dots"></i>
        </button>
        <ul class="vg-dropdowns-content hide">
          <% if (row.installed) { %>
            <li class="vg-dropdowns-li" data-action="settings">设置</li>
            <li class="vg-dropdowns-li color-error" data-action="uninstall">卸载</li>
            <% if (row.has_update) { %>
              <li class="vg-dropdowns-li" data-action="install">更新到 v<%= row.remote_version %></li>
            <% } %>
          <% } else { %>
            <li class="vg-dropdowns-li" data-action="install">安装</li>
          <% } %>
        </ul>
      </div>
    </div>

    <div class="tpl-card-cover">
      <% if (row.cover) { %>
        <img src="<%= row.cover %>" alt="<%= row.name %>">
      <% } else { %>
        <i class="vg-icon icon-folder-off tpl-card-placeholder"></i>
      <% } %>
    </div>

    <div class="tpl-card-body">
      <div class="tpl-card-main">
        <p class="tpl-card-name" title="<%= row.name %>">
          <span class="tpl-card-name-text"><%= row.name %></span>
          <% if (row.installed) { %><span class="tpl-card-installed-badge">已安装</span><% } %>
        </p>
        <p class="tpl-card-meta"><%= row.type_label %> · <%= row.status_text %></p>
        <% if (row.updated_at_text) { %>
          <p class="tpl-card-meta">更新于 <%= row.updated_at_text %></p>
        <% } %>
      </div>
    </div>
  </div>
<% }) %>
`;
