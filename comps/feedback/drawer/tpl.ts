/** 抽屉数据。 */
export type DrawerData = {
  title?: string;
  /** 内容 HTML（插槽） */
  body: string;
  /** 底部操作 HTML（插槽） */
  footer?: string;
  /** 从哪一侧出现，默认 end */
  side?: "start" | "end";
  open?: boolean;
};

/** 抽屉：遮罩 + 内容容器，关闭由行为层绑定 `data-drawer-close`。 */
export const tpl_drawer = `
<div class="vg-drawers-container<%= it.open ? ' select' : '' %>"<% if (!it.open) { %> aria-hidden="true"<% } %>>
  <div class="vg-drawers" role="dialog" aria-modal="true" tabindex="-1" aria-label="<%= it.title || '抽屉' %>">
    <div class="vg-drawers-header">
      <span><%= it.title || '' %></span>
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-drawer-close aria-label="关闭">
        <i class="vg-icon icon-close" aria-hidden="true"></i>
      </button>
    </div>
    <div class="vg-drawers-body"><%~ it.body %></div>
    <% if (it.footer) { %><div class="vg-drawers-footer"><%~ it.footer %></div><% } %>
  </div>
</div>
`;

/**
 * 旧项目编辑抽屉：`vg-drawers-container` + 遮罩 + header/body/footer。
 * body 通常放 `tpl_form_section`，actions 放 `tpl_form_actions`。
 */
export const tpl_drawer_form = `
<div class="vg-drawers-container">
  <div class="flex1" data-drawer-close></div>
  <div class="vg-drawers row rowcolumn">
    <div class="vg-drawers-header prow-12 pcol-20 bg-white">
      <p class="font-size-20 color-gray-900 font-weight-lg"><%= it.title || '' %></p>
    </div>
    <div class="vg-drawers-body p-10 flex1 overflow-hidden">
      <div class="overflow-y set-scrollbar h-100%"><%~ it.body %></div>
    </div>
    <% if (it.actions) { %>
      <div class="vg-drawers-footer prow-12 pcol-20 bg-white"><%~ it.actions %></div>
    <% } %>
  </div>
</div>
`;
