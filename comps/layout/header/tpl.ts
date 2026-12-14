/** 页头导航项。 */
export type HeaderNavItem = {
  title: string;
  href: string;
  active?: boolean;
};

/** 站点头数据。 */
export type HeaderData = {
  logo?: string;
  name?: string;
  href?: string;
  nav?: HeaderNavItem[];
  /** 右侧操作 HTML（插槽） */
  actions?: string;
  /** 预览头菜单展开态 */
  menuOpen?: boolean;
  /** 预览头菜单内容（插槽） */
  menu?: string;
};

/** 文档站页头：`vg-headers-doc`。 */
export const tpl_header = `
<header class="vg-headers-doc">
  <a class="logo" href="<%= it.href || '/' %>">
    <% if (it.logo) { %><img src="<%= it.logo %>" alt="<%= it.name || '' %>"><% } %>
    <% if (it.name) { %><span class="name"><%= it.name %></span><% } %>
  </a>

  <% if (it.nav && it.nav.length) { %>
    <nav class="nav">
      <% it.nav.forEach(function(item){ %>
        <a class="nav-li<%= item.active ? ' select' : '' %>"
           href="<%= item.href %>"
           <% if (item.active) { %>aria-current="page"<% } %>><%= item.title %></a>
      <% }) %>
    </nav>
  <% } %>

  <% if (it.actions) { %><div class="vg-headers-doc-actions"><%~ it.actions %></div><% } %>
</header>
`;

/** 预览页头：`vg-headers-preview-*`，含移动端菜单与遮罩。 */
export const tpl_header_preview = `
<div class="vg-headers-preview-container<%= it.menuOpen ? ' select' : '' %>">
  <div class="vg-headers-preview">
    <div class="vg-headers-preview-logo">
      <% if (it.logo) { %><img class="logo" src="<%= it.logo %>" alt="<%= it.name || '' %>"><% } %>
    </div>
    <div class="vg-headers-preview-title"><%= it.name || '' %></div>
  </div>
  <div class="vg-headers-preview-menu-box">
    <div class="vg-headers-preview-menu-container"><%~ it.menu || '' %></div>
  </div>
  <div class="vg-headers-preview-overlay" data-header-close></div>
</div>
`;
