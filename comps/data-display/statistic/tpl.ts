/** 统计卡片数据。 */
export type StatisticData = {
  title: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  icon?: string;
  trend?: "up" | "down";
  trendText?: string;
  description?: string;
};

/** 统计卡片：工作台/分析页的指标卡。 */
export const tpl_statistic = `
<div class="vg-card vg-statistic">
  <div class="vg-card-body">
    <div class="row align-center justify-space-between">
      <p class="vg-card-title"><%= it.title %></p>
      <% if (it.icon) { %><i class="vg-icon <%= it.icon %>" aria-hidden="true"></i><% } %>
    </div>
    <p class="font-size-20 font-weight-lg"><%= it.prefix || '' %><%= it.value %><%= it.suffix || '' %></p>
    <% if (it.trendText) { %>
      <p class="font-size-14 color-gray-500"><%= it.trendText %></p>
    <% } %>
    <% if (it.description) { %><p class="vg-card-text"><%= it.description %></p><% } %>
  </div>
</div>
`;
