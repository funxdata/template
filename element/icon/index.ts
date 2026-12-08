import type { IconData } from "./types.ts";

/** 图标元素：`vg-icon` + `icon-*`，图标字体由外部 icons 包提供。 */
export const tpl_icon = `
<% var iconName = it.name || 'circle'; %>
<% var iconClass = iconName.indexOf('icon-') === 0 ? iconName : 'icon-' + iconName; %>
<i class="vg-icon <%= iconClass %><%= it.size ? ' ' + it.size : '' %><%= it.spin ? ' icon-spin' : '' %>"
   <% if (it.label) { %>role="img" aria-label="<%= it.label %>"<% } else { %>aria-hidden="true"<% } %>></i>
`;

export type { IconData };
