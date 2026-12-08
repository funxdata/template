import type { RateData } from "./types.ts";

/** 评分：参考 Element Plus Rate，输出星星项、选中态与分数文字。 */
export const tpl_rate = `
<% var value = it.value || 0; var max = it.max || 5; %>
<div class="vg-rate<%= it.disabled ? ' disabled' : '' %>"
     role="slider"
     tabindex="<%= it.disabled ? -1 : 0 %>"
     aria-valuenow="<%= value %>"
     aria-valuemin="0"
     aria-valuemax="<%= max %>"
     aria-label="<%= it.label || '评分' %>">
  <% for (var i = 1; i <= max; i++) { %>
    <% var active = i <= Math.floor(value); var half = !active && it.allowHalf && i - 0.5 <= value; %>
    <span class="vg-rate-item<%= active ? ' select' : '' %><%= half ? ' half' : '' %>" data-value="<%= i %>">
      <i class="vg-icon icon-star" aria-hidden="true"></i>
    </span>
  <% } %>
  <% if (it.showScore) { %><span class="vg-rate-text"><%= value %> 分</span><% } %>
  <% if (it.showText && it.texts && it.texts.length) { %><span class="vg-rate-text"><%= it.texts[Math.max(0, Math.ceil(value) - 1)] || '' %></span><% } %>
</div>
`;

export type { RateData };
