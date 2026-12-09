import type { StatisticData } from "@/comps/data-display/statistic/tpl.ts";

export type DashboardAction = {
  title: string;
  href?: string;
  key?: string;
};

export type DashboardActivity = {
  title: string;
  time?: string;
};

/** 工作台数据：欢迎区 + 指标卡 + 快捷操作 + 最近活动。 */
export type DashboardPageData = {
  welcome?: string;
  subtitle?: string;
  stats?: StatisticData[];
  quickActions?: DashboardAction[];
  activities?: DashboardActivity[];
};

/** 工作台：参考 Arco Design Pro Workplace 页面结构。 */
export const dashboard_tpl = `
<div class="row rowcolumn flex1 gap-10">
  <div class="vg-card">
    <div class="vg-card-body">
      <p class="vg-card-title"><%= it.welcome || '工作台' %></p>
      <% if (it.subtitle) { %><p class="vg-card-text"><%= it.subtitle %></p><% } %>
    </div>
  </div>

  <div class="row gap-10">
    <% ;(it.stats || []).forEach(function(stat){ %>
      <%~ include("tpl_statistic", stat) %>
    <% }) %>
  </div>

  <div class="row gap-10">
    <div class="vg-card">
      <div class="vg-card-body">
        <p class="vg-card-title">快捷操作</p>
        <div class="row gap-10">
          <% ;(it.quickActions || []).forEach(function(action){ %>
            <% if (action.href) { %>
              <a class="vg-btn btn-size-sm" href="<%= action.href %>"><%= action.title %></a>
            <% } else { %>
              <button class="vg-btn btn-size-sm" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
            <% } %>
          <% }) %>
        </div>
      </div>
    </div>

    <div class="vg-card">
      <div class="vg-card-body">
        <p class="vg-card-title">最近活动</p>
        <ul>
          <% ;(it.activities || []).forEach(function(activity){ %>
            <li class="row align-center justify-space-between">
              <span><%= activity.title %></span>
              <span class="color-gray-500"><%= activity.time || '' %></span>
            </li>
          <% }) %>
        </ul>
      </div>
    </div>
  </div>
</div>
`;
