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
<div class="vg-drawers-container<%= it.open ? ' select' : '' %>"<%= it.open ? '' : ' aria-hidden="true"' %>>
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
