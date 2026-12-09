import type { TableColumn, TableRow } from "@/comps/data-display/table/tpl.ts";
import type { PageAction, PageBase, PaginationInfo, TabItem } from "@/types/page.ts";

/** 列表页数据：标题 + tabs + 操作 + 表格 + 分页。 */
export type ListPageData = PageBase & {
  tabs?: TabItem[];
  actions?: PageAction[];
  columns: TableColumn[];
  rows?: TableRow[];
  pagination?: PaginationInfo;
  empty?: string;
  showActions?: boolean;
};

/**
 * 通用列表页：直接组合旧项目的 `tpl_list_page` + `tpl_table` + 分页。
 * 适合门店、预约、成员、优惠券、商品等后台列表页。
 */
export const list_tpl = `
<% var tabs = it.tabs && it.tabs.length ? include("tpl_vg_tabs", { items: it.tabs }) : ""; %>
<% var setting = include("tpl_table_setting", { actions: it.actions || [] }); %>
<% var pagination = it.pagination ? include("tpl_pagination", it.pagination) : ""; %>
<% var toolbar = include("tpl_table_set", { left: setting, pagination: pagination }); %>
<% var table = include("tpl_table", { columns: it.columns, rows: it.rows, empty: it.empty, showActions: it.showActions }); %>
<%~ include("tpl_list_page", { title: it.title, tabs: tabs, toolbar: toolbar, table: table }) %>
`;
