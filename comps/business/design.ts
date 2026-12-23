/**
 * 设计软件选择 / 检测列表模板（由 dytescn/ui init_ui / setting_ui 迁移而来）。
 * 样式使用 stylesheet 的 `styles/components/design.scss` 语义类。
 */

/** 设计软件下拉选择面板。 */
export const tpl_design_choose = `
  <div class="vg-dropdowns-content tpl-design-choose">
    <div class="dropdowns-modules border">
      <% it.designsofts.forEach(function(rowitem){ %>
          <a class="dropdowns-modules-items tpl-design-soft-item" data-design-soft-item
             data-name="<%=rowitem.name%>"
             data-version="<%=rowitem.version%>">
              <p class="txticons vg-avatar-bg avatar-size-xs not-bg mr-8 tpl-design-soft-icon">
                  <i class="vg-icon"><%~ rowitem.icon %></i>
              </p>
              <p class="txtvalue tpl-design-soft-name"><%=rowitem.name %></p>
          </a>
      <% }) %>
    </div>
    <div class="dropdowns-modules border">
      <a class="dropdowns-modules-items tpl-design-soft-item" href="/setting/info">
         <p class="txticons vg-avatar-bg avatar-size-xs not-bg mr-8 color-error tpl-design-soft-icon"></p>
         <p class="txtvalue color-error tpl-design-soft-name">设置设计软件</p>
      </a>
    </div>
  </div>
`;

/** 设计软件检测输入行与已安装软件列表。 */
export const tpl_design_soft_list = `
<li class="tpl-setting-item row">
    <div class="flex-auto tpl-design-search-field">
        <input type="text" id="design_keyword" placeholder="输入软件关键字，如 Illustrator" class="vg-input tpl-design-search-input" />
    </div>
    <button class="vg-btn btn-size-md" id="check_design_soft">检测</button>
</li>

<!-- 软件列表项 -->
<% it.designsofts.forEach(function(rowitem){ %>
<li class="tpl-setting-item row" id="profile_description">
    <div class="flex-auto">
        <p class="text font-size-14 color-gray-900 tpl-design-soft-title">
            <span class="tpl-design-soft-icon">
                <%~ rowitem.icon %>
            </span> <%= rowitem.name %>
        </p>
        <p class="span mt-4 font-size-12 color-gray-500 tpl-design-soft-meta">
            版本: <%= rowitem.version %> | 路径: <%= rowitem.install_path || '未记录' %>
        </p>
    </div>
    <button class="vg-btn btn-size-md btn-type-error" data-action="delete_software" data-id="<%= rowitem.id %>">删除</button>
</li>
<% }) %>
`;
