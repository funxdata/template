// 页面级结构组件：页头、工具栏、区块头、空状态、设置列表
// 约定：每个被 include 的模板拿到的 data 就是 `it`。

/** 通用按钮/链接，供页头、工具栏、卡片复用。接收单个 PageAction */
export const tpl_action = `
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var cls = 'vg-btn btn-size-' + (it.size || 'md') + (it.variant && it.variant !== 'default' ? ' btn-type-' + it.variant : '') + (it.disabled ? ' disabled' : '') + (it.className ? ' ' + it.className : ''); %>
<% var extra = (it.id ? ' id="' + it.id + '"' : '') + attrs(it.attrs); %>
<% if (it.href) { %>
  <a class="<%= cls %>"
     href="<%= it.disabled ? 'javascript:;' : it.href %>"
     data-action="<%= it.key %>"<%~ extra %>
     <% if (it.disabled) { %>aria-disabled="true" tabindex="-1"<% } %>>
    <% if (it.icon) { %><i class="vg-icon <%= it.icon %>"></i><% } %>
    <% if (it.title) { %><span><%= it.title %></span><% } %>
  </a>
<% } else { %>
  <button class="<%= cls %>"
          type="button"
          data-action="<%= it.key %>"<%~ extra %>
          <% if (it.disabled) { %>disabled<% } %>>
    <% if (it.icon) { %><i class="vg-icon <%= it.icon %>"></i><% } %>
    <% if (it.title) { %><span><%= it.title %></span><% } %>
  </button>
<% } %>
`;

/** 页头：标题 + 副标题 + 右侧操作。接收页面数据 */
export const tpl_page_header = `
<header class="tpl-page-header">
  <div class="tpl-page-heading">
    <h5 class="tpl-page-title"><%= it.title %></h5>
    <% if (it.subtitle) { %>
      <p class="tpl-page-subtitle"><%= it.subtitle %></p>
    <% } %>
  </div>
  <% if (it.actions && it.actions.length) { %>
    <div class="tpl-page-actions">
      <% it.actions.forEach(function(action){ %>
        <%~ include("tpl_action", action) %>
      <% }) %>
    </div>
  <% } %>
</header>
`;

/** 工具栏：搜索 + 筛选 + 右侧操作/分页；支持左右命名插槽。接收页面数据 */
export const tpl_page_toolbar = `
<% var slots = it.slots || {}; %>
<% var left = slots.toolbarLeft || ((it.leftHtml !== undefined || it.leftTpl) ? { html: it.leftHtml, tpl: it.leftTpl, data: it.leftData } : null); %>
<% var right = slots.toolbarRight || ((it.rightHtml !== undefined || it.rightTpl) ? { html: it.rightHtml, tpl: it.rightTpl, data: it.rightData } : null); %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<div class="tpl-page-toolbar"<%~ attrs(it.toolbarAttrs) %>>
  <% if (left) { %>
    <% if (left.html !== undefined) { %><%~ left.html %><% } else if (left.tpl) { %><%~ include(left.tpl, left.data || it) %><% } %>
  <% } else { %>
    <% if (it.search) { %><%~ include("tpl_search", it.search) %><% } %>
    <% if (it.filters && it.filters.length) { %><% it.filters.forEach(function(filter){ %><%~ include("tpl_action", filter) %><% }) %><% } %>
  <% } %>

  <% if (right || (it.toolbarActions && it.toolbarActions.length) || it.pagination) { %>
    <div class="tpl-toolbar-right">
      <% if (right) { %>
        <% if (right.html !== undefined) { %><%~ right.html %><% } else if (right.tpl) { %><%~ include(right.tpl, right.data || it) %><% } %>
      <% } else if (it.toolbarActions && it.toolbarActions.length) { %>
        <% it.toolbarActions.forEach(function(action){ %><%~ include("tpl_action", action) %><% }) %>
      <% } %>
      <% if (it.pagination) { %>
        <%~ include("tpl_pagination", it.pagination) %>
      <% } %>
    </div>
  <% } %>
</div>
`;

/** 区块头：接收 { title, extra? } */
export const tpl_section_header = `
<div class="tpl-page-section-header">
  <h6 class="tpl-page-section-title"><%= it.title %></h6>
  <% if (it.extra) { %>
    <span class="tpl-page-section-extra"><%= it.extra %></span>
  <% } %>
</div>
`;

/** 空状态：接收 { empty: EmptyState } */
export const tpl_page_empty = `
<div class="tpl-empty">
  <i class="vg-icon <%= (it.empty && it.empty.icon) || 'icon-folder-off' %> tpl-empty-icon"></i>
  <p class="tpl-empty-title"><%= (it.empty && it.empty.title) || '暂无内容' %></p>
  <% if (it.empty && it.empty.description) { %>
    <p class="tpl-empty-desc"><%= it.empty.description %></p>
  <% } %>
</div>
`;

/** 页面骨架：页头 + 工具条 + 主体，支持命名插槽 */
export const tpl_page = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return include(fallback, it); if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return include(fallback, it); }; %>
<div class="tpl-page<%= it.className ? ' ' + it.className : '' %>"<%~ attrs(it.pageAttrs) %>>
  <%~ renderSlot(slots.header, "tpl_page_header") %>
  <%~ renderSlot(slots.toolbar, "tpl_page_toolbar") %>
  <div class="tpl-page-body"<%~ attrs(it.bodyAttrs) %>>
    <% if (slots.body) { %>
      <%~ renderSlot(slots.body, "tpl_page_body") %>
    <% } else if (it.content !== undefined) { %>
      <%~ it.content %>
    <% } else { %>
      <%~ include("tpl_page_body", it) %>
    <% } %>
  </div>
</div>
`;

/** 页面主体：接收 { content?, sections?, attrs?, className? } */
export const tpl_page_body = `
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<div class="tpl-page-body<%= it.className ? ' ' + it.className : '' %>"<%~ attrs(it.attrs) %>>
  <% if (it.content !== undefined) { %><%~ it.content %><% } %>
  <% if (it.sections && it.sections.length) { %><% it.sections.forEach(function(section){ %><%~ include("tpl_page_section", section) %><% }) %><% } %>
</div>
`;

/** 页面区块：接收 { title?, extra?, content?, attrs?, className? } */
export const tpl_page_section = `
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<section class="tpl-page-section<%= it.className ? ' ' + it.className : '' %>"<%~ attrs(it.attrs) %>>
  <% if (it.title) { %><%~ include("tpl_section_header", { title: it.title, extra: it.extra }) %><% } %>
  <% if (it.content !== undefined) { %><%~ it.content %><% } %>
</section>
`;

/** 设置行：接收单个 SettingItem */
export const tpl_setting_item = `
<li class="tpl-setting-item" data-key="<%= it.key %>">
  <% if (it.avatar) { %>
    <span class="tpl-setting-avatar" style="background-image:url('<%= it.avatar %>')"></span>
  <% } %>

  <div class="tpl-setting-main">
    <p class="tpl-setting-title"><%= it.title %></p>
    <% if (it.value) { %>
      <p class="tpl-setting-desc"><span data-role="value"><%= it.value %></span></p>
    <% } %>
    <% if (it.description) { %>
      <p class="tpl-setting-desc"><%= it.description %></p>
    <% } %>
    <% if (it.input) { %>
      <input class="tpl-input tpl-setting-input"
             type="<%= it.input.type || 'text' %>"
             placeholder="<%= it.input.placeholder || '' %>"
             value="<%= it.input.value || '' %>">
    <% } %>
    <% if (it.accept) { %>
      <input class="tpl-setting-file" type="file" accept="<%= it.accept %>">
    <% } %>
  </div>

  <% if (it.button) { %>
    <div class="tpl-setting-actions">
      <%~ include("tpl_action", it.button) %>
    </div>
  <% } %>
</li>
`;

/** 设置列表：接收 { items: SettingItem[], empty?: EmptyState } */
export const tpl_setting_list = `
<% if (it.items && it.items.length) { %>
  <ul class="tpl-setting-list">
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_setting_item", item) %>
    <% }) %>
  </ul>
<% } else { %>
  <%~ include("tpl_page_empty", { empty: it.empty }) %>
<% } %>
`;

/**
 * 旧项目列表页骨架：标题 + 可选 tabs + 表格工具栏 + 表格。
 * `tabs` / `toolbar` / `table` 都是已渲染 HTML 插槽。
 */
export const tpl_list_page = `
<div class="row rowcolumn flex1">
  <div class="row align-center prow-16 pcol-20 color-gray-800 h-60">
    <h5 class="h5 font-weight-lg"><%= it.title %></h5>
  </div>
  <div class="vg-card-tables row rowcolumn flex1 bg-gray-50 p-10 gap-10">
    <% if (it.tabs) { %><div class="bg-white prow-8 pcol-20 border-radius-lg"><%~ it.tabs %></div><% } %>
    <div class="row rowcolumn flex1 bg-white p-20 border-radius-lg">
      <%~ it.toolbar || '' %>
      <%~ it.table %>
    </div>
  </div>
</div>
`;
