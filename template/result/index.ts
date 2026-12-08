export type ResultStatus = "success" | "warning" | "error" | "info";

export type ResultAction = {
  title: string;
  href?: string;
  key?: string;
  variant?: string;
};

/** 结果页数据。 */
export type ResultPageData = {
  status?: ResultStatus;
  title: string;
  description?: string;
  actions?: ResultAction[];
};

/** 结果页：参考 Element Plus Result / Arco Pro Result。 */
export const result_tpl = `
<div class="vg-card">
  <div class="vg-card-body text-center">
    <i class="vg-icon <%= it.status === 'error' ? 'icon-close' : 'icon-tip' %> font-size-20" aria-hidden="true"></i>
    <p class="font-size-20 font-weight-lg"><%= it.title %></p>
    <% if (it.description) { %><p class="vg-card-text"><%= it.description %></p><% } %>
    <% if (it.actions && it.actions.length) { %>
      <div class="row justify-center gap-10">
        <% ;it.actions.forEach(function(action){ %>
          <% if (action.href) { %>
            <a class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" href="<%= action.href %>"><%= action.title %></a>
          <% } else { %>
            <button class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
          <% } %>
        <% }) %>
      </div>
    <% } %>
  </div>
</div>
`;
