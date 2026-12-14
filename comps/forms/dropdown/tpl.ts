/** 下拉菜单项。 */
export type DropdownItem = {
  label: string;
  value?: string;
  /** 危险操作，输出 deletetxt */
  danger?: boolean;
  disabled?: boolean;
  /** 在此项前输出分隔线 */
  dividerBefore?: boolean;
};

/** 下拉菜单数据。 */
export type DropdownData = {
  /** 触发器文字 */
  trigger: string;
  items: DropdownItem[];
  open?: boolean;
  /** 菜单 id，用于 aria-controls */
  menuId?: string;
};

/** 下拉菜单：触发器 + 菜单项。 */
export const tpl_dropdown = `
<div class="vg-dropdown">
  <button class="vg-dropdown-title"
          type="button"
          aria-haspopup="menu"
          aria-expanded="<%= it.open ? 'true' : 'false' %>"
          <% if (it.menuId) { %>aria-controls="<%= it.menuId %>"<% } %>>
    <span class="names"><%= it.trigger %></span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </button>

  <div class="vg-dropdown-content<%= it.open ? '' : ' hide' %>"
       role="menu"
       <% if (it.menuId) { %>id="<%= it.menuId %>"<% } %>>
    <% ;(it.items || []).forEach(function(item){ %>
      <% if (item.dividerBefore) { %><div class="vg-dropdown-divider" role="separator"></div><% } %>
      <button class="vg-dropdown-li<%= item.danger ? ' deletetxt' : '' %><%= item.disabled ? ' disabled' : '' %>"
              type="button"
              role="menuitem"
              data-value="<%= item.value || '' %>"
              <% if (item.disabled) { %>disabled aria-disabled="true"<% } %>><%= item.label %></button>
    <% }) %>
  </div>
</div>
`;
