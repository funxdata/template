import type {
  CardSize,
  MediaCardItem,
  PageAction,
  PageBase,
  TabItem,
} from "@/types/page.ts";

/**
 * 素材管理页（对应 project/material_ui）
 * 结构：页头 → 工具条（搜索/分页）→ 类型标签 → 卡片网格
 */
export type MaterialPageData = PageBase & {
  /** 类型标签：全部/图片/视频/文档… */
  tabs?: TabItem[];
  /** 素材卡片 */
  items?: MediaCardItem[];
  /** 工具条左侧额外筛选 */
  filters?: PageAction[];
  /** 卡片与网格尺寸类型，默认 sm（紧凑） */
  size?: CardSize;
  /** 页面标识（data-page），默认 material；插件市场等复用本布局时可覆写 */
  dataPage?: string;
};

/** 素材管理页模板。 */
export const material_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return include(fallback, it); if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return include(fallback, it); }; %>
<div class="tpl-page" data-page="<%= it.dataPage || 'material' %>"<%~ attrs(it.pageAttrs) %>>
  <%~ renderSlot(slots.header, "tpl_page_header") %>
  <%~ renderSlot(slots.toolbar, "tpl_page_toolbar") %>

  <div class="tpl-page-body"<%~ attrs(it.bodyAttrs) %>>
    <% if (slots.body) { %>
      <%~ renderSlot(slots.body, "tpl_page_body") %>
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

          <%~ include("tpl_media_grid", { items: it.items, size: it.size || 'sm', empty: slots.empty || it.empty, gridAttrs: slots.grid && slots.grid.attrs, gridClassName: slots.grid && slots.grid.className }) %>
        <% } %>
      </section>
    <% } %>
  </div>
</div>
`;
