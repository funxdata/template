/** 折叠面板项。 */
export type AccordionItem = {
  key?: string;
  title: string;
  /** 内容 HTML（插槽） */
  content: string;
  open?: boolean;
  disabled?: boolean;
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
        <span class="name"><%= item.title %></span>
        <i class="vg-icon icon-down" aria-hidden="true"></i>
      </div>
      <div class="vg-accordion-content" id="<%= panelId %>"><%~ item.content %></div>
    </li>
  <% }) %>
</ul>
`;
