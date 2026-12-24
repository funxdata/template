/** 折叠面板项。 */
export type AccordionItem = {
  key?: string;
  title: string;
  /** 头部简介，显示在标题下方 */
  desc?: string;
  /** 内容 HTML（插槽） */
  content: string;
  open?: boolean;
  disabled?: boolean;
  /** 头部最左侧是否输出删除按钮（图标按钮，默认关闭） */
  remove?: boolean;
  /** 删除按钮的 `data-action`，默认 `remove` */
  removeAction?: string;
  /** 删除按钮图标，默认 `icon-close`（x 型） */
  removeIcon?: string;
};

/** 折叠面板数据。 */
export type AccordionData = {
  items: AccordionItem[];
  /** 用于生成 aria-controls 的实例 key */
  key?: string;
};

/** 折叠面板：`vg-accordion`，展开项追加 `select`。 */
export const tpl_accordion = `
<ul class="vg-accordion">
  <% ;(it.items || []).forEach(function(item, index){ %>
    <% var panelId = 'accordion-' + (it.key || 'default') + '-' + index; %>
    <li class="vg-accordion-li<%= item.open ? ' select' : '' %><%= item.disabled ? ' disabled' : '' %>">
      <div class="vg-accordion-title"
           role="button"
           tabindex="<%= item.disabled ? -1 : 0 %>"
           aria-expanded="<%= item.open ? 'true' : 'false' %>"
           aria-controls="<%= panelId %>"
           <% if (item.disabled) { %>aria-disabled="true"<% } %>>
        <% if (item.remove) { %>
          <button class="vg-btn btn-icons btn-size-sm mr-12"
                  type="button"
                  data-action="<%= item.removeAction || 'remove' %>"
                  data-key="<%= item.key || '' %>"
                  title="删除"
                  aria-label="删除">
            <i class="vg-icon <%= item.removeIcon || 'icon-close' %> color-error" aria-hidden="true"></i>
          </button>
        <% } %>
        <div class="name">
          <div class="font-weight-lg"><%= item.title %></div>
          <% if (item.desc) { %><div class="font-size-12 color-gray-500"><%= item.desc %></div><% } %>
        </div>
        <i class="vg-icon icon-down" aria-hidden="true"></i>
      </div>
      <div class="vg-accordion-content" id="<%= panelId %>"><%~ item.content %></div>
    </li>
  <% }) %>
</ul>
`;
