import type { ResultAction } from "../result/index.ts";

/** 异常页数据。 */
export type ExceptionPageData = {
  code?: string | number;
  title: string;
  description?: string;
  actions?: ResultAction[];
};

/** 异常页：403 / 404 / 500 等状态的通用页面。 */
export const exception_tpl = `
<div class="vg-card">
  <div class="vg-card-body text-center">
    <p class="font-size-24 font-weight-lg color-gray-500"><%= it.code || '404' %></p>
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

export type { ResultAction };
