/**
 * 素材库业务模板（由 dytescn/ui material_ui 迁移而来）。
 */

/** 素材卡片列表：封面、名称、更新时间与类型图标；删除按钮悬停显示。默认 `sm` 紧凑尺寸。 */
export const tpl_material_card = `
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<% var defaultSize = it.size || 'sm'; %>
<% it.lists.forEach(function(row){ %>
  <% var size = row.size || defaultSize; %>
  <div class="tpl-card material-card<%= cardSizeCls(size) %>" data-id="<%= row.id %>" data-uuid="<%= row.uuid %>">
    <div class="tpl-card-tools">
      <button class="vg-btn btn-size-sm tpl-card-action material-card-delete" type="button"
              data-action="delete" title="删除" aria-label="删除">
        <i class="vg-icon icon-close" aria-hidden="true"></i>
      </button>
    </div>
    <div class="tpl-card-cover"<% if (row.cover) { %> style="background-image:url('<%= row.cover %>')"<% } %>>
      <% if (row.cover) { %>
        <img src="<%= row.cover %>" alt="<%= row.name %>">
      <% } else { %>
        <i class="vg-icon icon-folder-off tpl-card-placeholder"></i>
      <% } %>
    </div>
    <div class="tpl-card-body">
      <div class="tpl-card-main">
        <p class="tpl-card-name" title="<%= row.name %>"><%= row.name %></p>
        <% if (row.updated_at) { %>
          <p class="tpl-card-meta">更新于 <%= row.updated_at %></p>
        <% } %>
      </div>
      <% if (row.type_icon) { %>
        <span class="tpl-card-avatar material-card-type-icon" style="background-image:url('<%= row.type_icon %>')"></span>
      <% } %>
    </div>
  </div>
<% }) %>
`;

/** 素材预览与编辑抽屉：按 `mode` 渲染预览，下方合并名称 / 介绍编辑表单。 */
export const tpl_material_preview = `
<div class="material-preview" data-mode="<%= it.mode %>">
  <% if (it.mode === "image") { %>
    <div class="material-preview-stage">
      <img src="<%= it.url %>" alt="<%= it.name %>">
    </div>
  <% } else if (it.mode === "video") { %>
    <div class="material-preview-stage material-preview-video">
      <video controls preload="metadata" src="<%= it.url %>"></video>
    </div>
  <% } else if (it.mode === "audio") { %>
    <div class="material-preview-stage material-preview-audio">
      <audio controls preload="metadata" src="<%= it.url %>"></audio>
    </div>
  <% } else if (it.mode === "font") { %>
    <div class="material-preview-stage material-preview-font">
      <div class="material-font-sample" data-role="font-sample">Aa Bb Cc 0123456789</div>
    </div>
    <div class="material-font-controls">
      <label class="material-font-field">
        <span class="material-edit-label">预览文字</span>
        <div class="vg-input input-size-md">
          <input data-role="font-text" type="text" maxlength="80"
                 value="敏捷的棕色狐狸跳过了懒狗 The quick brown fox"
                 autocomplete="off">
        </div>
      </label>
      <label class="material-font-field">
        <span class="material-edit-label">字号</span>
        <input data-role="font-size" type="range" min="16" max="96" value="40">
      </label>
    </div>
    <p class="material-preview-tip" data-role="font-error"></p>
  <% } else { %>
    <div class="material-preview-unsupported">
      <p class="material-preview-unsupported-title"><%= it.unsupported_title %></p>
      <p class="material-preview-unsupported-desc"><%= it.unsupported_desc %></p>
    </div>
    <% if (it.cover) { %>
      <div class="material-preview-stage">
        <img src="<%= it.cover %>" alt="<%= it.name %>">
      </div>
    <% } %>
    <% if (it.url) { %>
      <p class="material-preview-tip"><a href="<%= it.url %>" target="_blank" rel="noopener">在新窗口打开文件</a></p>
    <% } %>
  <% } %>
  <dl class="material-preview-meta">
    <% if (it.type_name) { %><div class="material-preview-meta-item"><dt>类型</dt><dd><%= it.type_name %></dd></div><% } %>
    <div class="material-preview-meta-item"><dt>格式</dt><dd><%= it.format_text %></dd></div>
    <% if (it.mime) { %><div class="material-preview-meta-item"><dt>MIME</dt><dd><%= it.mime %></dd></div><% } %>
    <% if (it.size_text) { %><div class="material-preview-meta-item"><dt>大小</dt><dd><%= it.size_text %></dd></div><% } %>
  </dl>
  <div class="material-edit-form">
    <label class="material-edit-field">
      <span class="material-edit-label">名称</span>
      <div class="vg-input input-size-md">
        <input data-field="name" type="text" maxlength="120"
               placeholder="请输入素材名称" value="<%= it.name %>" autocomplete="off">
      </div>
    </label>
    <label class="material-edit-field">
      <span class="material-edit-label">详细介绍</span>
      <div class="vg-textarea">
        <textarea data-field="description" class="vg-textarea-value" rows="5" maxlength="2000"
                  placeholder="请输入素材的详细介绍"><%= it.description %></textarea>
      </div>
    </label>
    <p class="material-edit-error" data-role="error"></p>
  </div>
</div>
`;
