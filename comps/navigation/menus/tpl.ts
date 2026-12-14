/** 菜单项。 */
export type MenuItem = {
  title: string;
  href?: string;
  icon?: string;
  active?: boolean;
};

/** 菜单数据。 */
export type MenusData = {
  items: MenuItem[];
};

/** 通用菜单：`vg-menus` + `menus-bars`，选中项追加 `select`。 */
export const tpl_menus = `
<ul class="vg-menus">
  <% ;(it.items || []).forEach(function(item){ %>
    <li class="vg-menus-li<%= item.active ? ' select' : '' %>">
      <a class="menus-bars"
         href="<%= item.href || 'javascript:;' %>"
         <% if (item.active) { %>aria-current="page"<% } %>>
        <% if (item.icon) { %><i class="vg-icon <%= item.icon %> icons" aria-hidden="true"></i><% } %>
        <span class="text"><%= item.title %></span>
      </a>
    </li>
  <% }) %>
</ul>
`;
