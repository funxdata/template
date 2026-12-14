/** 路径面包屑项。 */
export type OpenFolderPathItem = {
  title: string;
  href?: string;
};

/** 目录选择器数据。 */
export type OpenFolderData = {
  path: OpenFolderPathItem[];
  /** 文件列表 HTML（插槽） */
  body?: string;
  /** 底部操作 HTML（插槽） */
  actions?: string;
  /** 无上级目录时置为 false */
  canGoUp?: boolean;
};

/** 目录选择器：按钮组 + 路径面包屑 + 内容区 + 底部操作。 */
export const tpl_open_folder = `
<div class="vg-open-folder-container">
  <div class="vg-open-folder">
    <div class="vg-open-folder-content">
      <div class="vg-open-folder-content-header">
        <div class="btn-group">
          <button class="vg-btn btn-size-sm"
                  type="button"
                  data-action="up"
                  <% if (it.canGoUp === false) { %>disabled aria-disabled="true"<% } %>>
            <i class="vg-icon icon-left" aria-hidden="true"></i>
          </button>
        </div>
        <div class="path">
          <ul class="vg-breadcrumbs">
            <% ;(it.path || []).forEach(function(item, index, list){ %>
              <li class="vg-breadcrumbs-li">
                <% if (item.href && index < list.length - 1) { %>
                  <a href="<%= item.href %>"><%= item.title %></a>
                <% } else { %>
                  <span><%= item.title %></span>
                <% } %>
              </li>
            <% }) %>
          </ul>
        </div>
      </div>

      <div class="vg-open-folder-content-list"><%~ it.body || '' %></div>
      <div class="vg-open-folder-content-footer"><%~ it.actions || '' %></div>
    </div>
  </div>
</div>
`;
