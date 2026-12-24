/** Markdown 编辑模块数据。 */
export type MarkdownEditorData = {
  /** 表单字段名，输出到 textarea 的 name */
  name?: string;
  /** Markdown 源文 */
  value?: string;
  /** 服务端预渲染的预览 HTML；未传时由业务层用 marked 渲染 value */
  preview?: string;
  placeholder?: string;
  /** 编辑区行数，默认 8 */
  rows?: number;
  readOnly?: boolean;
  /** 默认激活的标签：edit（编辑）/ preview（预览） */
  active?: "edit" | "preview";
};

/**
 * Markdown 编辑模块：编辑 / 预览标签 + textarea + 预览区。
 *
 * 交互由业务层或演示站的 `bindPreview` 处理：`data-markdown-editor` 内的
 * 标签切换 `[data-md-pane]`，输入时把源文渲染进 `[data-md-preview]`。
 */
export const tpl_markdown_editor = `
<% var active = it.active === 'preview' ? 'preview' : 'edit'; %>
<div class="row rowcolumn gap-8" data-markdown-editor>
  <%~ include("tpl_tabs", { items: [
    { key: "edit", title: "编辑", active: active === "edit" },
    { key: "preview", title: "预览", active: active === "preview" }
  ] }) %>
  <div data-md-pane="edit"<%= active === 'edit' ? '' : ' hidden' %>>
    <div class="vg-textarea">
      <textarea class="vg-textarea-value"
                rows="<%= it.rows || 8 %>"
                placeholder="<%= it.placeholder || '输入 Markdown 内容' %>"
                data-md-input<% if (it.name) { %> name="<%= it.name %>"<% } %><% if (it.readOnly) { %> readonly<% } %>><%= it.value || '' %></textarea>
    </div>
  </div>
  <div class="markdown-body" data-md-pane="preview" data-md-preview<%= active === 'preview' ? '' : ' hidden' %>><%~ it.preview || '' %></div>
</div>
`;
