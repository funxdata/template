/**
 * 工作区 / 项目业务模板（由 dytescn/ui workspace_ui 迁移而来）。
 * 内联样式已收敛为 stylesheet 中的语义类。
 */

/** 内置默认封面（SVG data URI），cover 为空时使用，避免请求默认封面 404。 */
export const DEFAULT_COVER = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMjAiIGhlaWdodD0iMjAwIiB2aWV3Qm94PSIwIDAgMzIwIDIwMCI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj4KPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZWVmMmZmIi8+PHN0b3Agb2Zmc2V0PSIwLjU1IiBzdG9wLWNvbG9yPSIjZGJlYWZlIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjZTBmMmZlIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjMyMCIgaGVpZ2h0PSIyMDAiIGZpbGw9InVybCgjZykiLz4KPGNpcmNsZSBjeD0iMjU2IiBjeT0iNDYiIHI9IjM0IiBmaWxsPSIjYmZkYmZlIiBvcGFjaXR5PSIwLjY1Ii8+CjxjaXJjbGUgY3g9IjQ4IiBjeT0iMTY0IiByPSI0NiIgZmlsbD0iI2M3ZDJmZSIgb3BhY2l0eT0iMC41NSIvPgo8ZyBmaWxsPSJub25lIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIwLjc1Ij4KPHBhdGggZD0iTTExMiA3MmgzNGwxMiAxNGg1MGE4IDggMCAwIDEgOCA4djQwYTggOCAwIDAgMS04IDhoLTk2YTggOCAwIDAgMS04LThWODBhOCA4IDAgMCAxIDgtOHoiLz4KPC9nPgo8ZyBmaWxsPSIjNjQ3NDhiIiBvcGFjaXR5PSIwLjU1Ij4KPHJlY3QgeD0iMTI4IiB5PSIxMDYiIHdpZHRoPSI2NCIgaGVpZ2h0PSI2IiByeD0iMyIvPgo8cmVjdCB4PSIxMjgiIHk9IjEyMCIgd2lkdGg9IjQyIiBoZWlnaHQ9IjYiIHJ4PSIzIi8+CjwvZz4KPC9zdmc+";

/** 设计文件卡片列表。默认 `md` 默认尺寸。 */
export const tpl_workspace_design_card = `
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<% var defaultSize = it.size || 'md'; %>
<% it.designfiles.forEach(function(rowitem){ %>
  <% var size = rowitem.size || defaultSize; %>
  <% var cover = rowitem.cover ? ('/assets/' + rowitem.cover) : '${DEFAULT_COVER}'; %>
  <div class="tpl-card workspace-design-card<%= cardSizeCls(size) %>" data-uuid="<%= rowitem.uuid %>" data-name="<%= rowitem.name %>" data-type-name="<%= rowitem.design_type_name || '' %>" data-action="openFile">
    <div class="tpl-card-cover" style="background-image:url('<%= cover %>')">
      <span class="tpl-card-fileicon"><%~ rowitem.icon_svg %></span>
    </div>
    <div class="tpl-card-body">
      <div class="tpl-card-main">
        <p class="tpl-card-name" title="<%= rowitem.name %>"><%= rowitem.name %></p>
        <p class="tpl-card-meta">最新版本：<span><%= rowitem.latest_version_name || '—' %></span></p>
        <p class="tpl-card-meta">更新于：<span><%= rowitem.updated_at_display || '' %></span></p>
      </div>
    </div>
    <div class="tpl-card-tools">
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="viewSteps" title="查看版本" aria-label="查看版本">
        <i class="vg-icon icon-history"></i>
      </button>
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="cardMenu" title="更多操作" aria-label="更多操作" aria-expanded="false">
        <i class="vg-icon icon-dots"></i>
      </button>
      <div class="workspace-card-menu" data-role="card-menu" hidden>
        <button type="button" data-action="deleteFile">删除文件</button>
      </div>
    </div>
  </div>
<% }) %>
`;

/** 设计文件版本列表。 */
export const tpl_workspace_version_list = `
<% if (!it.versions || it.versions.length === 0) { %>
  <div class="tpl-page-empty tpl-version-empty">
    <p class="tpl-version-empty-title">暂无版本更新记录</p>
    <p class="tpl-version-empty-desc">保存设计文件后会自动生成版本</p>
  </div>
<% } else { %>
  <% it.versions.forEach(function(v){ %>
    <div class="vg-drawers-module tpl-version-item">
      <div class="tpl-version-head">
        <% if (v.cover) { %>
          <img src="/assets/<%= v.cover %>" alt="" class="tpl-version-cover">
        <% } %>
        <div class="tpl-version-main">
          <p class="vg-drawers-module-title tpl-version-title"><%= v.design_name || '设计文件' %> · <%= v.name || '版本' %></p>
          <p class="tpl-version-meta">更新时间：<%= v.created_at || '' %></p>
        </div>
      </div>
      <% if (v.logs) { %><p class="tpl-version-log"><%= v.logs %></p><% } %>
      <% if (v.fuid) { %><p class="tpl-version-uid">ostfil：<%= v.fuid %></p><% } %>
      <% if (v.version_object) { %><p class="tpl-version-uid">designdb：<%= v.version_object.db_name %> / <%= v.version_object.collection %> / <%= v.version_object.object_uid %></p><% } %>
    </div>
  <% }) %>
<% } %>
`;

/** 大屏工作目录选择列表。 */
export const tpl_workspace_screen_picker_list = `
<% if (!it.screens || it.screens.length === 0) { %>
  <div class="tpl-page-empty tpl-screen-empty">
    <p class="tpl-screen-empty-title">未找到大屏工作目录</p>
    <p class="tpl-screen-empty-desc">请先在 screen 中创建 .screen 工作目录</p>
  </div>
<% } else { %>
  <% it.screens.forEach(function(s){ %>
    <div class="vg-drawers-module tpl-screen-item">
      <div class="tpl-screen-head">
        <div class="tpl-screen-main">
          <p class="vg-drawers-module-title tpl-screen-title"><%= s.design_name || s.file_name || s.project || s.stem %></p>
          <p class="tpl-screen-meta">工作目录：<%= s.name %><% if (s.project) { %> · 项目：<%= s.project %><% } %><% if (s.port) { %> · 端口：<%= s.port %><% } %></p>
          <% if (s.latest_version_name) { %><p class="tpl-screen-version">最新版本：<%= s.latest_version_name %></p><% } %>
        </div>
        <div class="tpl-screen-action">
          <% if (s.registered) { %>
            <span class="tpl-screen-state is-registered">已添加</span>
          <% } else { %>
            <button class="vg-btn btn-size-sm" type="button" data-screen-picker-action="register" data-screen-index="<%= s.index %>">添加</button>
          <% } %>
        </div>
      </div>
    </div>
  <% }) %>
<% } %>
`;

/** 添加文件来源选择：本机文件 / 本机文件夹。 */
export const tpl_workspace_add_source = `
<div class="vg-dialog-box" data-dialog="add-source">
  <div class="vg-dialog" role="dialog" aria-modal="true">
    <div class="vg-dialog-header">添加文件</div>
    <div class="vg-dialog-body">
      <p class="tpl-dialog-text">从本机选择文件或文件夹添加到当前项目：可编辑的设计文件会迁移进本系统；选择的目录会按规则匹配设计类型。</p>
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn btn-type-brand" type="button" data-add-source-action="file">选择文件</button>
      <button class="vg-btn" type="button" data-add-source-action="dir">选择文件夹</button>
      <button class="vg-btn" type="button" data-add-source-action="cancel">取消</button>
    </div>
  </div>
</div>
`;

/** 目录未匹配到设计类型时，设置并保存目录匹配规则。 */
export const tpl_workspace_dir_rule = `
<div class="vg-dialog-box" data-dialog="dir-rule">
  <div class="vg-dialog" role="dialog" aria-modal="true">
    <div class="vg-dialog-header">设置目录匹配规则</div>
    <div class="vg-dialog-body">
      <p class="tpl-dialog-text tpl-dialog-text-strong">目录：<%= it.path %></p>
      <p class="tpl-dialog-text">未匹配到设计类型，请选择对应的设计类型并设置匹配规则（规则保存后，同类目录会自动匹配）。</p>
      <div class="vg-input-group mb-16">
        <label class="font-size-13 color-gray-700">设计类型</label>
        <select class="vg-input" data-rule-field="type">
          <% it.types.forEach(function(t){ %>
            <option value="<%= t.uuid %>" data-type-name="<%= t.type_name %>"><%= t.type_name %></option>
          <% }) %>
        </select>
      </div>
      <div class="vg-input-group mb-16">
        <label class="font-size-13 color-gray-700">匹配方式</label>
        <select class="vg-input" data-rule-field="rule_type">
          <option value="path"<%= it.ruleType === 'path' ? ' selected' : '' %>>此目录路径</option>
          <option value="suffix"<%= it.ruleType === 'suffix' ? ' selected' : '' %>>目录名后缀</option>
          <option value="has_file"<%= it.ruleType === 'has_file' ? ' selected' : '' %>>目录包含文件</option>
        </select>
      </div>
      <div class="vg-input-group mb-16">
        <label class="font-size-13 color-gray-700">规则值</label>
        <input class="vg-input" data-rule-field="pattern" value="<%= it.pattern %>" placeholder="目录路径 / .screen / screen.json" />
      </div>
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn btn-type-brand" type="button" data-dir-rule-action="confirm">保存规则并添加</button>
      <button class="vg-btn" type="button" data-dir-rule-action="cancel">取消</button>
    </div>
  </div>
</div>
`;
