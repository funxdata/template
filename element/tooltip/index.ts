/** 提示位置。 */
export type TooltipPosition = "top" | "right" | "bottom" | "left";

/** 提示数据。 */
export type TooltipData = {
  /** 提示内容 */
  content: string;
  /** 触发器内容（插槽） */
  trigger: string;
  position?: TooltipPosition;
  /** 用于 aria-describedby 的 id */
  id?: string;
};

/** 提示：`vg-tooltip` + `tooltip-position-*`，默认依赖 CSS hover/focus 展示。 */
export const tpl_tooltip = `
<span class="vg-tooltip tooltip-position-<%= it.position || 'top' %>"
      <% if (it.id) { %>id="<%= it.id %>"<% } %>
      data-tip="<%= it.content %>"><%~ it.trigger %></span>
`;
