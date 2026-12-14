// 页面骨架中的导航组件：侧栏、标签页、面包屑

/** 应用侧栏：logo + 图标菜单 + 可选扩展/底部插槽 */
export const tpl_app_aside = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot){ if (!slot) return ''; if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return ''; }; %>
<aside class="tpl-app-aside<%= it.className ? ' ' + it.className : '' %>"<%~ attrs(it.attrs) %>>
  <div class="tpl-aside-logo">
    <a href="<%= it.home || '/' %>" title="<%= it.brand || 'home' %>">
      <img src="<%= it.logo %>" alt="<%= it.brand || 'logo' %>">
    </a>
  </div>

  <nav class="tpl-aside-menus">
    <% it.items.forEach(function(item){ %>
      <a class="tpl-aside-item <%= item.active ? 'is-active' : '' %>"
         href="<%= item.href %>"
         title="<%= item.title %>"
         <% if (item.active) { %>aria-current="page"<% } %>>
        <i class="vg-icon <%= item.icon %> tpl-aside-item-icon"></i>
        <span class="tpl-aside-item-title"><%= item.title %></span>
      </a>
    <% }) %>
  </nav>

  <% if (slots.extra) { %>
    <div class="tpl-aside-extra"><%~ renderSlot(slots.extra) %></div>
  <% } %>

  <% if (slots.footer) { %>
    <div class="tpl-aside-footer"><%~ renderSlot(slots.footer) %></div>
  <% } else if (it.user) { %>
  <div class="tpl-aside-footer">
    <a class="vg-avatar border-radius-max" href="<%= it.user.href || '/setting' %>" title="<%= it.user.name || '' %>">
      <img src="<%= it.user.avatar || '' %>" alt="<%= it.user.name || '' %>">
    </a>
  </div>
  <% } %>
</aside>
`;

/** 标签页：带 href 渲染为链接，否则渲染为按钮（data-tab 供事件委托） */
export const tpl_tabs = `
<div class="tpl-tabs" role="tablist">
  <% it.items.forEach(function(item){ %>
    <% if (item.href) { %>
      <a class="tpl-tabs-item <%= item.active ? 'is-active' : '' %>"
         href="<%= item.href %>"
         role="tab"
         aria-selected="<%= item.active ? 'true' : 'false' %>"><%= item.title %></a>
    <% } else { %>
      <button class="tpl-tabs-item <%= item.active ? 'is-active' : '' %>"
              type="button"
              role="tab"
              data-tab="<%= item.key %>"
              aria-selected="<%= item.active ? 'true' : 'false' %>"><%= item.title %></button>
    <% } %>
  <% }) %>
</div>
`;

/** 面包屑：最后一项为当前页 */
export const tpl_breadcrumbs = `
<ul class="tpl-breadcrumbs">
  <% it.items.forEach(function(item, index){ %>
    <li>
      <% if (index > 0) { %><span class="tpl-breadcrumbs-sep">/</span><% } %>
      <% if (item.href && index < it.items.length - 1) { %>
        <a href="<%= item.href %>"><%= item.title %></a>
      <% } else { %>
        <span class="tpl-breadcrumbs-current"><%= item.title %></span>
      <% } %>
    </li>
  <% }) %>
</ul>
`;

/** 兼容旧项目的 vg-tabs 标签页：保留 vg-tabs-li / select，内部输出 tab 语义。 */
export const tpl_vg_tabs = `
<ul class="vg-tabs<%= it.className ? ' ' + it.className : '' %>"<% if (it.id) { %> id="<%= it.id %>"<% } %> role="tablist">
  <% ;(it.items || []).forEach(function(item){ %>
    <li class="vg-tabs-li<%= item.active ? ' select' : '' %>"<% if (item.key) { %> data-tab="<%= item.key %>"<% } %>>
      <% if (item.href) { %>
        <a href="<%= item.href %>"
           role="tab"
           aria-selected="<%= item.active ? 'true' : 'false' %>"<% if (item.disabled) { %> aria-disabled="true" tabindex="-1"<% } %>><%= item.title %></a>
      <% } else { %>
        <button type="button"
                class="vg-tabs-btn"
                role="tab"
                aria-selected="<%= item.active ? 'true' : 'false' %>"<%= item.disabled ? ' disabled' : '' %>><%= item.title %></button>
      <% } %>
    </li>
  <% }) %>
</ul>
`;
