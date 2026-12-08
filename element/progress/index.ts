/** 进度条数据。 */
export type ProgressData = {
  value: number;
  max?: number;
  variant?: "line" | "circle";
  /** 是否显示百分比文字，默认显示 */
  label?: boolean;
};

/** 进度条：线形 + 圆形，输出 `role="progressbar"` 与 aria 数值。 */
export const tpl_progress = `
<% var max = it.max || 100; %>
<% var value = Math.max(0, Math.min(it.value || 0, max)); %>
<% var percent = Math.round(value / max * 100); %>
<% if (it.variant === 'circle') { %>
  <div class="vg-progress-circle-module"
       role="progressbar"
       aria-valuenow="<%= value %>"
       aria-valuemin="0"
       aria-valuemax="<%= max %>">
    <span class="vg-progress-circle-text"><%= percent %>%</span>
  </div>
<% } else { %>
  <div class="vg-progresss"
       role="progressbar"
       aria-valuenow="<%= value %>"
       aria-valuemin="0"
       aria-valuemax="<%= max %>">
    <div class="vg-progresss-bar"><div class="bar" style="width:<%= percent %>%"></div></div>
    <% if (it.label !== false) { %><span class="vg-progresss-text"><%= percent %>%</span><% } %>
  </div>
<% } %>
`;
