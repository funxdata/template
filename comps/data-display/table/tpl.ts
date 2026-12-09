/** 表格列。 */
export type TableColumn = {
  title: string;
  /** 列宽类，如 tables-width-sm */
  width?: string;
  className?: string;
};

/** 表格单元格。 */
export type TableCell = {
  text?: string;
  /** 单元格 HTML（插槽） */
  html?: string;
  image?: string;
  imageClass?: string;
  className?: string;
};

/** 行操作项。 */
export type TableAction = {
  title: string;
  href?: string;
  key?: string;
  danger?: boolean;
};

/** 表格行。 */
export type TableRow = {
  uuid?: string;
  cells: TableCell[];
  actions?: TableAction[];
};

/** 表格数据。 */
export type TableData = {
  columns: TableColumn[];
  rows?: TableRow[];
  empty?: string;
  id?: string;
  /** 是否输出操作列，默认在有 actions 时输出 */
  showActions?: boolean;
};

export type TableToolbarData = {
  /** 左侧操作/筛选 HTML（插槽） */
  left?: string;
  /** 右侧分页 HTML（插槽） */
  pagination?: string;
};

/** 表格工具栏：左侧操作 + 右侧分页。 */
export const tpl_table_set = `
<div class="tables-set row mb-8">
  <div class="flex1 row align-center"><%~ it.left || '' %></div>
  <div class="vg-paginations"><%~ it.pagination || '' %></div>
</div>
`;

/** 表格设置栏按钮：接收 { actions: PageAction[] }。 */
export const tpl_table_setting = `
<% ;(it.actions || []).forEach(function(action){ %>
  <% if (action.href) { %>
    <a class="vg-btn btn-size-<%= action.size || 'sm' %><%= action.variant ? ' btn-type-' + action.variant : '' %> mr-8"
       href="<%= action.href %>"><%= action.title %></a>
  <% } else { %>
    <button class="vg-btn btn-size-<%= action.size || 'sm' %><%= action.variant ? ' btn-type-' + action.variant : '' %> mr-8"
            type="button"
            data-action="<%= action.key || '' %>"><%= action.title %></button>
  <% } %>
<% }) %>
`;

/** 表格：`vg-tables` + 表头 + 行 + 可选操作列。 */
export const tpl_table = `
<% var rows = it.rows || []; %>
<% var showActions = it.showActions !== false && rows.some(function(row){ return row.actions && row.actions.length; }); %>
<div class="vg-tables rowcolumn flex-auto"<%= it.id ? ' id="' + it.id + '"' : '' %>>
  <div class="vg-tables-header">
    <% ;(it.columns || []).forEach(function(column){ %>
      <div class="tables-col<%= column.width ? ' ' + column.width : '' %><%= column.className ? ' ' + column.className : '' %>"><%= column.title %></div>
    <% }) %>
    <% if (showActions) { %><div class="tables-col tables-width-sm">操作</div><% } %>
  </div>
  <div class="vg-tables-body">
    <div class="tables-body-scroller">
      <% if (!rows.length) { %>
        <div class="p-20 color-gray-500"><%= it.empty || '暂无数据' %></div>
      <% } else { %>
        <% rows.forEach(function(row){ %>
          <div class="tables-row pages-team-manage-row"<%= row.uuid ? ' data-uuid="' + row.uuid + '"' : '' %>>
            <% ;(row.cells || []).forEach(function(cell){ %>
              <div class="tables-col pages-team-manage-col<%= cell.className ? ' ' + cell.className : '' %>">
                <div class="team-manage-namestext flex-auto row align-center color-gray-800">
                  <% if (cell.image) { %>
                    <img class="w-60 h-60<%= cell.imageClass ? ' ' + cell.imageClass : '' %>" src="<%= cell.image %>" alt="">
                  <% } else if (cell.html) { %>
                    <%~ cell.html %>
                  <% } else { %>
                    <span class="font-size-14 text-overflow"><%= cell.text || '' %></span>
                  <% } %>
                </div>
              </div>
            <% }) %>
            <% if (showActions) { %>
              <div class="tables-col tables-width-sm">
                <div class="vg-dropdowns-modules" style="max-width:40px;">
                  <div class="vg-dropdowns-title">
                    <button class="vg-btn btn-icons" type="button"><i class="vg-icon icon-dots"></i></button>
                  </div>
                  <ul class="vg-dropdowns-content" style="max-width:40px;">
                    <% ;(row.actions || []).forEach(function(action){ %>
                      <li class="vg-dropdowns-li<%= action.danger ? ' deletetxt' : '' %>"
                          <%= action.key ? 'data-action="' + action.key + '"' : '' %>>
                        <% if (action.href) { %><a href="<%= action.href %>"><%= action.title %></a><% } else { %><%= action.title %><% } %>
                      </li>
                    <% }) %>
                  </ul>
                </div>
              </div>
            <% } %>
          </div>
        <% }) %>
      <% } %>
    </div>
  </div>
</div>
`;
