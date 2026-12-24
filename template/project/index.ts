import type {
  CardSize,
  PageAction,
  PageBase,
  ProjectCardItem,
} from "@/types/page.ts";

/**
 * 项目列表页（对应 project/workspace_ui 的「所有项目」）
 * 结构：页头 → 工具条（搜索/归档筛选/分页）→ 新建卡 + 项目卡网格
 */
export type ProjectPageData = PageBase & {
  items?: ProjectCardItem[];
  addCard?: { key: string; title: string; icon?: string; size?: CardSize };
  filters?: PageAction[];
  /** 卡片与网格尺寸类型，默认 md（默认） */
  size?: CardSize;
};

/** 项目列表页模板。 */
export const project_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return include(fallback, it); if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return include(fallback, it); }; %>
<div class="tpl-page" data-page="project"<%~ attrs(it.pageAttrs) %>>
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
          <%~ include("tpl_project_grid", { items: it.items, addCard: it.addCard, size: it.size || 'md', empty: slots.empty || it.empty, gridAttrs: slots.grid && slots.grid.attrs, gridClassName: slots.grid && slots.grid.className }) %>
        <% } %>
      </section>
    <% } %>
  </div>
</div>
`;
