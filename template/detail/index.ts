export type DetailItem = {
  label: string;
  value: string;
};

export type DetailAction = {
  title: string;
  href?: string;
  key?: string;
  variant?: string;
};

/** 详情页数据。 */
export type DetailPageData = {
  title: string;
  subtitle?: string;
  items: DetailItem[];
  actions?: DetailAction[];
};

/** 详情页：页头 + 操作 + 描述字段列表。 */
export const detail_tpl = `
<div class="row rowcolumn flex1 gap-10">
  <div class="row align-center justify-space-between">
    <div>
      <p class="font-size-20 font-weight-lg"><%= it.title %></p>
      <% if (it.subtitle) { %><p class="font-size-14 color-gray-500"><%= it.subtitle %></p><% } %>
    </div>
    <% if (it.actions && it.actions.length) { %>
      <div class="row gap-10">
        <% ;it.actions.forEach(function(action){ %>
          <% if (action.href) { %>
            <a class="vg-btn btn-size-sm<%= action.variant ? ' btn-type-' + action.variant : '' %>" href="<%= action.href %>"><%= action.title %></a>
          <% } else { %>
            <button class="vg-btn btn-size-sm<%= action.variant ? ' btn-type-' + action.variant : '' %>" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
          <% } %>
        <% }) %>
      </div>
    <% } %>
  </div>

  <div class="vg-card">
    <div class="vg-card-body">
      <ul>
        <% ;(it.items || []).forEach(function(item){ %>
          <li class="row align-center mb-12">
            <span class="w-105 color-gray-500"><%= item.label %></span>
            <span><%= item.value %></span>
          </li>
        <% }) %>
      </ul>
    </div>
  </div>
</div>
`;
