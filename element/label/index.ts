import type { LabelData } from "./types.ts";

/** 表单标签：`vg-label`，支持 strong 标记与必填星号。 */
export const tpl_label = `
<label class="vg-label<%= it.strong ? ' on-strong' : '' %><%= it.required ? ' vg-label-required' : '' %><%= it.disabled ? ' disabled' : '' %>"
       <% if (it.for) { %>for="<%= it.for %>"<% } %>
       <% if (it.disabled) { %>aria-disabled="true"<% } %>>
  <% if (it.strong) { %><span class="vg-label-strong"><%= it.strongText || '必填' %></span><% } %>
  <span><%= it.text %></span>
</label>
`;

export type { LabelData };
