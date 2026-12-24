import type {
  BreadcrumbItem,
  CardSize,
  DesignFileItem,
  PageBase,
  TabItem,
} from "@/types/page.ts";

/**
 * 工作区页（对应 project/workspace_ui）
 * 结构：页头（项目名）→ 标签页 + 面包屑/新建 → 设计文件卡片网格
 */
export type WorkspacePageData = PageBase & {
  project?: { uuid?: string; name: string; description?: string };
  tabs?: TabItem[];
  /** 当前标签：list / setting */
  activeTab?: string;
  breadcrumbs?: BreadcrumbItem[];
  files?: DesignFileItem[];
  /** 卡片与网格尺寸类型，默认 md（默认） */
  size?: CardSize;
};

/** 工作区页模板。 */
export const workspace_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot){ if (!slot) return ''; if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return ''; }; %>
<div class="tpl-page" data-page="workspace"<%~ attrs(it.pageAttrs) %>>
  <% if (slots.header) { %><%~ renderSlot(slots.header) %><% } else { %><%~ include("tpl_page_header", it) %><% } %>

  <% if (slots.toolbar) { %>
    <%~ renderSlot(slots.toolbar) %>
  <% } else { %>
    <div class="tpl-page-toolbar">
      <% if (slots.toolbarLeft) { %><%~ renderSlot(slots.toolbarLeft) %><% } else if (it.tabs && it.tabs.length) { %><%~ include("tpl_tabs", { items: it.tabs }) %><% } %>

      <% if (slots.toolbarRight) { %>
        <div class="tpl-toolbar-right"><%~ renderSlot(slots.toolbarRight) %></div>
      <% } else if ((it.breadcrumbs && it.breadcrumbs.length) || (it.actions && it.actions.length)) { %>
        <div class="tpl-toolbar-right">
          <% if (it.breadcrumbs && it.breadcrumbs.length) { %><%~ include("tpl_breadcrumbs", { items: it.breadcrumbs }) %><% } %>
          <% if (it.actions && it.actions.length) { %><% it.actions.forEach(function(action){ %><%~ include("tpl_action", action) %><% }) %><% } %>
        </div>
      <% } %>
    </div>
  <% } %>

  <div class="tpl-page-body"<%~ attrs(it.bodyAttrs) %>>
    <% if (slots.body) { %>
      <%~ renderSlot(slots.body) %>
    <% } else { %>
      <section class="tpl-page-section">
        <% if (slots.grid && (slots.grid.html !== undefined || slots.grid.tpl)) { %>
          <div class="tpl-grid<%= slots.grid.className ? ' ' + slots.grid.className : '' %>"<%~ attrs(slots.grid.attrs) %>>
            <% if (slots.grid.html !== undefined) { %><%~ slots.grid.html %><% } else { %><%~ include(slots.grid.tpl, slots.grid.data || it) %><% } %>
          </div>
        <% } else { %>
          <%~ include("tpl_design_grid", { items: it.files, size: it.size || 'md', empty: slots.empty || it.empty, gridAttrs: slots.grid && slots.grid.attrs, gridClassName: slots.grid && slots.grid.className }) %>
        <% } %>
      </section>
    <% } %>
  </div>
</div>
`;
