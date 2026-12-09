// 表单类原子模板：搜索框、输入行、上传行

/** 搜索框：接收 SearchConfig */
export const tpl_search = `
<label class="tpl-search">
  <i class="vg-icon icon-search tpl-search-icon"></i>
  <input id="<%= it.id || 'tpl_search' %>"
         type="search"
         placeholder="<%= it.placeholder || '搜索' %>"
         value="<%= it.value || '' %>"
         autocomplete="off">
</label>
`;

/** 单行输入：接收 { label?, name?, type?, placeholder?, value? } */
export const tpl_input = `
<label class="tpl-input-row">
  <% if (it.label) { %>
    <span class="tpl-input-label"><%= it.label %></span>
  <% } %>
  <input class="tpl-input"
         type="<%= it.type || 'text' %>"
         <% if (it.name) { %>name="<%= it.name %>"<% } %>
         placeholder="<%= it.placeholder || '' %>"
         value="<%= it.value || '' %>"
         autocomplete="off">
</label>
`;

/** 表单行：左侧说明 + 右侧输入（设置/软件检测场景） */
export const tpl_form_row = `
<div class="tpl-form-row" data-key="<%= it.key %>">
  <div class="tpl-setting-main">
    <p class="tpl-setting-title"><%= it.title %></p>
    <% if (it.description) { %>
      <p class="tpl-setting-desc"><%= it.description %></p>
    <% } %>
  </div>
  <div class="tpl-setting-actions">
    <input class="tpl-input"
           type="<%= it.type || 'text' %>"
           placeholder="<%= it.placeholder || '' %>"
           value="<%= it.value || '' %>">
    <% if (it.button) { %>
      <%~ include("tpl_action", it.button) %>
    <% } %>
  </div>
</div>
`;

/** 上传行：头像/封面 + 说明 + 按钮 + 隐藏 file input */
export const tpl_upload_row = `
<div class="tpl-form-row" data-key="<%= it.key %>">
  <% if (it.avatar) { %>
    <span class="tpl-setting-avatar" style="background-image:url('<%= it.avatar %>')"></span>
  <% } %>
  <div class="tpl-setting-main">
    <p class="tpl-setting-title"><%= it.title %></p>
    <% if (it.description) { %>
      <p class="tpl-setting-desc"><%= it.description %></p>
    <% } %>
  </div>
  <div class="tpl-setting-actions">
    <button class="vg-btn btn-size-md" type="button" data-action="upload">
      <%= it.buttonText || '上传' %>
    </button>
    <input class="tpl-setting-file"
           type="file"
           accept="<%= it.accept || '.png,.jpg,.jpeg' %>">
  </div>
</div>
`;

/** 表单字段行：左侧标签 + 右侧控件。 */
export const tpl_field = `
<li class="row align-center mb-20">
  <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right"><%= it.label %></div>
  <div class="<%= it.className || 'flex1 row align-center gapcol-12' %>"><%~ it.input %></div>
  <div class="w-105 ml-20"></div>
</li>
`;

/** 输入字段。 */
export const tpl_field_input = `
<div class="vg-input input-size-lg flex1">
  <input placeholder="<%= it.placeholder || '' %>"
         data-name="<%= it.name || '' %>"
         <%= it.value ? 'value="' + it.value + '"' : '' %>
         autocomplete="off">
</div>
`;

/** 文本域字段。 */
export const tpl_field_textarea = `
<div class="vg-textarea">
  <textarea rows="<%= it.rows || 4 %>"
            class="vg-textarea-value"
            placeholder="<%= it.placeholder || '' %>"
            data-name="<%= it.name || '' %>"><%= it.value || '' %></textarea>
</div>
`;

/** 下拉选择字段。 */
export const tpl_field_select = `
<div class="vg-dropdowns-modules flex1" data-name="<%= it.name || '' %>">
  <div class="vg-dropdowns-title select_title">
    <button class="vg-btn btn-block btn-size-lg text-left" type="button">
      <p class="mr-4 flex1 text-overflow" data-role="value"><%= it.value || it.placeholder || '请选择' %></p>
      <i class="vg-icon icon-down"></i>
    </button>
  </div>
  <ul class="vg-dropdowns-content hide">
    <% ;(it.options || []).forEach(function(option){ %>
      <li class="vg-dropdowns-li" data-value="<%= option.value %>"><%= option.title %></li>
    <% }) %>
  </ul>
</div>
`;

/** 上传字段：头像/封面 + 上传按钮 + 说明。 */
export const tpl_field_upload = `
<div class="flex1 row justify-start">
  <div class="vg-avatar set-avatar mr-20"<% if (it.src) { %> style="background-image:url('<%= it.src %>')"<% } %>></div>
  <div class="flex1 text-left color-gray-800">
    <button class="vg-btn btn-size-lg mb-12 mt-8" type="button" data-action="upload">
      <i class="vg-icon icon-plus mr-4"></i>
      <span class="text"><%= it.buttonText || '上传图片' %></span>
    </button>
    <% if (it.description) { %><p class="font-size-12 color-gray-600"><%= it.description %></p><% } %>
  </div>
</div>
`;

/** 表单分组：抽屉内的 tabs + 字段列表。 */
export const tpl_form_section = `
<section class="vg-drawers-module bg-white border-radius">
  <div class="vg-drawers-module-title pt-16">
    <ul class="vg-tabs">
      <li class="vg-tabs-li select pcol-20"><%= it.title %></li>
    </ul>
  </div>
  <ul class="p-20">
    <% ;(it.fields || []).forEach(function(field){ %>
      <%~ include("tpl_field", field) %>
    <% }) %>
  </ul>
</section>
`;

/** 表单底部操作。 */
export const tpl_form_actions = `
<div class="item-footer row">
  <button class="vg-btn btn-type-brand mr-12" type="button" data-action="submit"><%= it.submitText || '保存' %></button>
  <button class="vg-btn" type="button" data-action="cancel"><%= it.cancelText || '取消' %></button>
</div>
`;
