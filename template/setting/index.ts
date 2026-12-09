import type {
  PageBase,
  SettingItem,
  TabItem,
} from "@/types/page.ts";

/**
 * 设置页（对应 project/setting_ui、init_ui、workspace_ui 的设置页）
 * 结构：页头 → 标签页 → 设置列表 →（可选）设计软件列表
 */
export type SettingPageData = PageBase & {
  tabs?: TabItem[];
  activeTab?: string;
  /** 基础设置项 */
  items?: SettingItem[];
  /** 设计软件等分组设置项 */
  groups?: Array<{
    key: string;
    title: string;
    extra?: string;
    items: SettingItem[];
  }>;
};

/** 设置页模板。 */
export const setting_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot){ if (!slot) return ''; if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return ''; }; %>
<div class="tpl-page" data-page="setting"<%~ attrs(it.pageAttrs) %>>
  <% if (slots.header) { %><%~ renderSlot(slots.header) %><% } else { %><%~ include("tpl_page_header", it) %><% } %>
  <% if (slots.toolbar) { %><%~ renderSlot(slots.toolbar) %><% } %>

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
          <% if (it.tabs && it.tabs.length) { %>
            <div class="tpl-tabs-block">
              <%~ include("tpl_tabs", { items: it.tabs }) %>
            </div>
          <% } %>

          <%~ include("tpl_setting_list", { items: it.items, empty: slots.empty || it.empty }) %>
        <% } %>
      </section>

      <% if (it.groups && it.groups.length) { %>
        <% it.groups.forEach(function(group){ %>
          <section class="tpl-page-section">
            <%~ include("tpl_section_header", group) %>
            <%~ include("tpl_setting_list", { items: group.items, empty: it.empty }) %>
          </section>
        <% }) %>
      <% } %>
    <% } %>
  </div>
</div>
`;
