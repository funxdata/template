/**
 * 设备管理页面模板（由 dytescn/ui device_ui 迁移而来）。
 * 页面骨架复用 `tpl_page_header` / `tpl_search` / `tpl_action`。
 * 视觉样式由 stylesheet 的 `styles/components/device.scss` 提供。
 */

/** 设备页整页模板。 */
export const tpl_device_app = `
<div class="tpl-page device-page" data-page="device">
  <%~ include("tpl_page_header", it) %>

  <div class="tpl-page-toolbar">
    <div class="row align-center w-auto gap-8" id="device-type-tabs">
      <% it.types.forEach(function(t){ %>
        <button class="vg-btn btn-size-sm<%= t.value === it.activeType ? ' btn-type-brand' : '' %>"
                type="button" data-type="<%= t.value %>"><%= t.label %></button>
      <% }) %>
    </div>
    <div class="flex1"></div>
    <%~ include("tpl_search", it.search) %>
    <%~ include("tpl_action", it.addAction) %>
  </div>

  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <div id="device-cards-content" class="tpl-grid overflow-y set-scrollbar"></div>
      <div id="device-load-more" class="device-load-more"></div>
    </section>
  </div>
  <div id="device-drawer-root"></div>
</div>
`;

/** 设备卡片列表。 */
export const tpl_device_card = `
<% it.lists.forEach(function(row){ %>
  <div class="tpl-card device-card" data-id="<%= row.id %>" data-uuid="<%= row.uuid %>">
    <div class="tpl-card-body">
      <div class="tpl-card-main">
        <p class="tpl-card-name" title="<%= row.name %>"><%= row.name %><span class="device-type-tag"><%= row.type_label %></span></p>
        <% if (row.address) { %>
          <p class="tpl-card-meta"><%= row.address %><%= row.protocol ? ' · ' + row.protocol : '' %></p>
        <% } %>
        <% if (row.model_text) { %>
          <p class="tpl-card-meta"><%= row.model_text %></p>
        <% } %>
        <% if (row.location) { %>
          <p class="tpl-card-meta">位置：<%= row.location %></p>
        <% } %>
      </div>
      <span class="device-status <%= row.status === 1 ? 'is-on' : 'is-off' %>"><%= row.status_text %></span>
    </div>
    <div class="device-card-actions">
      <button class="vg-btn btn-size-sm btn-type-brand" type="button" data-action="manage"
              title="管理" aria-label="管理">
        <i class="vg-icon icon-message" aria-hidden="true"></i>
      </button>
      <button class="vg-btn btn-size-sm" type="button" data-action="edit"
              title="编辑" aria-label="编辑">
        <i class="vg-icon icon-edit" aria-hidden="true"></i>
      </button>
      <button class="vg-btn btn-size-sm device-card-delete" type="button" data-action="delete"
              title="删除" aria-label="删除">
        <i class="vg-icon icon-delete" aria-hidden="true"></i>
      </button>
    </div>
  </div>
<% }) %>
`;

/** 设备表单：基本信息、网络、登录、其他。 */
export const tpl_device_form = `
<div class="device-form-grid">
  <label class="device-form-field">
    <span class="device-form-label">设备名称 <em>*</em></span>
    <div class="vg-input input-size-md">
      <input data-field="name" type="text" maxlength="120"
             placeholder="例如：前台打印机" value="<%= it.name %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">设备分类</span>
    <select data-field="device_type">
      <% it.type_options.forEach(function(opt){ %>
        <option value="<%= opt.value %>" <%= opt.value === it.device_type ? 'selected' : '' %>><%= opt.label %></option>
      <% }) %>
    </select>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">品牌</span>
    <div class="vg-input input-size-md">
      <input data-field="brand" type="text" maxlength="120" placeholder="例如：HP / Apple"
             value="<%= it.brand %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">型号</span>
    <div class="vg-input input-size-md">
      <input data-field="model" type="text" maxlength="120" placeholder="例如：LaserJet 1020"
             value="<%= it.model %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">序列号</span>
    <div class="vg-input input-size-md">
      <input data-field="serial_number" type="text" maxlength="120" placeholder="设备序列号"
             value="<%= it.serial_number %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">位置</span>
    <div class="vg-input input-size-md">
      <input data-field="location" type="text" maxlength="120" placeholder="例如：3 楼会议室"
             value="<%= it.location %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">IP / 主机名</span>
    <div class="vg-input input-size-md">
      <input data-field="ip" type="text" maxlength="120" placeholder="例如：192.168.1.20"
             value="<%= it.ip %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">协议</span>
    <div class="vg-input input-size-md">
      <input data-field="protocol" type="text" maxlength="40" placeholder="tcp / http / https / snmp"
             value="<%= it.protocol %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">端口</span>
    <div class="vg-input input-size-md">
      <input data-field="port" type="number" min="0" max="65535" placeholder="0"
             value="<%= it.port %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">登录账号</span>
    <div class="vg-input input-size-md">
      <input data-field="account" type="text" maxlength="120" placeholder="登录账号"
             value="<%= it.account %>" autocomplete="off">
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">登录密码</span>
    <div class="device-password-field">
      <div class="vg-input input-size-md">
        <input data-field="password" type="password" maxlength="200"
               placeholder="<%= it.password_placeholder %>" value="<%= it.password %>"
               autocomplete="new-password">
      </div>
      <button class="vg-btn btn-size-sm device-password-toggle" type="button"
              data-role="password-toggle" aria-label="显示密码" title="显示密码"
              aria-pressed="false">
        <i class="vg-icon icon-eye" aria-hidden="true"></i>
      </button>
    </div>
  </label>
  <label class="device-form-field">
    <span class="device-form-label">状态</span>
    <select data-field="status">
      <option value="1" <%= it.status === "1" ? 'selected' : '' %>>启用</option>
      <option value="0" <%= it.status === "0" ? 'selected' : '' %>>停用</option>
    </select>
  </label>
  <label class="device-form-field is-full">
    <span class="device-form-label">描述</span>
    <div class="vg-textarea">
      <textarea data-field="description" class="vg-textarea-value" rows="3" maxlength="1000"
                placeholder="设备用途、配置等说明"><%= it.description %></textarea>
    </div>
  </label>
  <label class="device-form-field is-full">
    <span class="device-form-label">备注</span>
    <div class="vg-input input-size-md">
      <input data-field="remark" type="text" maxlength="500" placeholder="备注信息"
             value="<%= it.remark %>" autocomplete="off">
    </div>
  </label>
</div>
<p class="device-form-error" data-role="error"></p>
`;
