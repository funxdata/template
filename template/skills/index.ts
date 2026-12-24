import type { PageAction, PageBase } from "@/types/page.ts";

/** skills 列表项。 */
export type SkillItem = {
  /** 业务标识；缺省按索引生成 */
  key?: string;
  /** 规范名称 */
  name: string;
  /** 简介：显示在折叠面板头部 */
  summary?: string;
  /** Markdown 内容：显示为编辑模块 */
  content?: string;
  /** 预渲染的预览 HTML，传入时作为编辑模块的初始预览 */
  html?: string;
  /** 是否默认展开 */
  open?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  /** 编辑区行数，默认 8 */
  rows?: number;
  /** 标题最左侧是否显示删除按钮，默认显示；传 false 隐藏 */
  remove?: boolean;
  /** 删除按钮的 `data-action`，默认 `delete-skill` */
  removeAction?: string;
};

/** skills 列表页数据。 */
export type SkillsPageData = PageBase & {
  items?: SkillItem[];
  /**
   * 页头右侧的添加按钮；默认输出「添加」按钮（`data-action="add-skill"`），
   * 传 `false` 可隐藏，也可传入自定义 `PageAction` 覆盖。
   */
  addAction?: PageAction | false;
};

/**
 * skills 列表页：页头 + 手风琴列表。
 *
 * 每个 skill 的头部显示名称与简介，点击展开后在内容区渲染 Markdown 编辑模块
 * （`tpl_markdown_editor`），可编辑源文并切换到预览。
 */
export const skills_tpl: string = `
<% var slots = it.slots || {}; %>
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return include(fallback, it); if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || it); return include(fallback, it); }; %>
<%
var addAction = it.addAction === false ? null : (it.addAction || {
  key: 'add-skill',
  title: '添加',
  icon: 'icon-plus',
  variant: 'brand'
});
var headerActions = (it.actions || []).slice();
if (addAction) headerActions.push(addAction);
var headerData = Object.assign({}, it, { actions: headerActions });
var accItems = (it.items || []).map(function(item, index){
  var key = item.key || ('skill-' + index);
  return {
    key: key,
    title: item.name,
    desc: item.summary || '',
    open: item.open,
    disabled: item.disabled,
    remove: item.remove !== false,
    removeAction: item.removeAction || 'delete-skill',
    content: include("tpl_markdown_editor", {
      name: key,
      value: item.content || '',
      preview: item.html || '',
      placeholder: '输入 Markdown 内容',
      rows: item.rows || 8,
      readOnly: item.readOnly
    })
  };
});
%>
<div class="tpl-page" data-page="skills"<%~ attrs(it.pageAttrs) %>>
  <% if (slots.header) { %>
    <%~ renderSlot(slots.header, "tpl_page_header") %>
  <% } else { %>
    <%~ include("tpl_page_header", headerData) %>
  <% } %>

  <div class="tpl-page-body"<%~ attrs(it.bodyAttrs) %>>
    <% if (slots.body) { %>
      <%~ renderSlot(slots.body, "tpl_page_body") %>
    <% } else { %>
      <section class="tpl-page-section">
        <% if (accItems.length) { %>
          <%~ include("tpl_accordion", { key: "skills", items: accItems }) %>
        <% } else { %>
          <%~ include("tpl_page_empty", { empty: it.empty || { title: "暂无 skills", description: "还没有添加任何 skill" } }) %>
        <% } %>
      </section>
    <% } %>
  </div>
</div>
`;
