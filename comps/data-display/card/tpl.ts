// 项目里出现的三类卡片：素材卡、项目卡、设计文件卡，以及统一的网格容器
// 注意：被 include 的模板拿到的 data 就是 `it`，因此卡片模板统一使用 `it.*`。

/** 素材/文件夹卡片：接收单个 MediaCardItem；actionsLayout 控制操作展示方式 */
export const tpl_media_card = `
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<% var actions = it.actions || []; %>
<% var inlineActions = it.actionsLayout === 'inline'; %>
<div class="tpl-card<%= cardSizeCls(it.size) %>" data-id="<%= it.id %>"<% if (it.uuid) { %> data-uuid="<%= it.uuid %>"<% } %>>
  <% if (actions.length) { %>
    <div class="tpl-card-tools<%= inlineActions ? ' tpl-card-tools-inline' : '' %>">
      <% if (inlineActions) { %>
        <% actions.forEach(function(action){ %>
          <% var actionCls = 'tpl-card-action' + (action.className ? ' ' + action.className : ''); %>
          <%~ include("tpl_action", Object.assign({}, action, { className: actionCls })) %>
        <% }) %>
      <% } else { %>
        <div class="vg-dropdowns">
          <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="menu" title="更多">
            <i class="vg-icon icon-dots"></i>
          </button>
          <ul class="vg-dropdowns-content hide">
            <% actions.forEach(function(action){ %>
              <li class="vg-dropdowns-li<%= action.variant === 'error' ? ' color-error' : '' %>"
                  data-action="<%= action.key %>"<% if (action.id) { %> id="<%= action.id %>"<% } %><%~ attrs(action.attrs) %>><%= action.title %></li>
            <% }) %>
          </ul>
        </div>
      <% } %>
    </div>
  <% } %>

  <div class="tpl-card-cover"<% if (it.cover) { %> style="background-image:url('<%= it.cover %>')"<% } %>>
    <% if (it.cover) { %>
      <img src="<%= it.cover %>" alt="<%= it.name %>">
    <% } else { %>
      <i class="vg-icon icon-folder-off tpl-card-placeholder"></i>
    <% } %>
  </div>

  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="<%= it.name %>"><%= it.name %></p>
      <% if (it.updated_at) { %>
        <p class="tpl-card-meta">更新于 <%= it.updated_at %></p>
      <% } %>
    </div>
    <% if (it.type_icon) { %>
      <span class="tpl-card-avatar" style="background-image:url('<%= it.type_icon %>')"></span>
    <% } %>
  </div>
</div>
`;

/** 项目卡片：整卡可点击，接收单个 ProjectCardItem */
export const tpl_project_card = `
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<a class="tpl-card<%= cardSizeCls(it.size) %>" href="<%= it.href || ('/workspace?puid=' + it.uuid) %>">
  <div class="tpl-card-cover"<% if (it.cover) { %> style="background-image:url('<%= it.cover %>')"<% } %>>
    <% if (it.cover) { %>
      <img src="<%= it.cover %>" alt="<%= it.name %>">
    <% } %>
  </div>
  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="<%= it.name %>"><%= it.name %></p>
      <% if (it.updated_at) { %>
        <p class="tpl-card-meta">更新于 <%= it.updated_at %></p>
      <% } %>
    </div>
    <% if (it.icon) { %>
      <span class="tpl-card-avatar" style="background-image:url('<%= it.icon %>')"></span>
    <% } %>
  </div>
</a>
`;

/** 设计文件卡片：封面 + 名称 + 时间 + 悬停操作，接收单个 DesignFileItem */
export const tpl_design_card = `
<% var cardSizeCls = function(size){ return size === 'sm' ? ' tpl-card--compact' : (size === 'lg' ? ' tpl-card--lg' : ''); }; %>
<div class="tpl-card<%= cardSizeCls(it.size) %>"<% if (it.uuid) { %> data-uuid="<%= it.uuid %>"<% } %>>
  <div class="tpl-card-cover"<% if (it.cover) { %> style="background-image:url('<%= it.cover %>')"<% } %>>
    <% if (it.icon_svg) { %>
      <span class="tpl-card-fileicon"><%~ it.icon_svg %></span>
    <% } %>
  </div>

  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="<%= it.name %>"><%= it.name %></p>
      <p class="tpl-card-meta">
        更新于：<span><%= it.updated_at_display || '' %></span>
      </p>
    </div>
  </div>

  <% if (it.actions && it.actions.length) { %>
    <div class="tpl-card-tools tpl-card-tools-bottom">
      <% it.actions.forEach(function(action){ %>
        <%~ include("tpl_action", action) %>
      <% }) %>
    </div>
  <% } %>
</div>
`;

/** 新建卡片：接收 { key, title, icon?, id?, className?, attrs? } */
export const tpl_add_card = `
<% var attrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% var addSizeCls = function(size){ return size === 'sm' ? ' tpl-add-card--compact' : (size === 'lg' ? ' tpl-add-card--lg' : ''); }; %>
<% var extra = (it.id ? ' id="' + it.id + '"' : '') + attrs(it.attrs); %>
<button class="tpl-add-card<%= addSizeCls(it.size) %><%= it.className ? ' ' + it.className : '' %>"
        type="button"
        data-action="<%= it.key %>"<%~ extra %>>
  <i class="vg-icon <%= it.icon || 'icon-plus' %> tpl-add-card-icon"></i>
  <span class="tpl-add-card-text"><%= it.title %></span>
</button>
`;

/** 素材网格：接收 { items: MediaCardItem[], empty?: EmptyState | Slot, gridAttrs?, gridClassName? } */
export const tpl_media_grid = `
<% var cardSize = it.size || 'md'; %>
<% var gridSizeCls = function(size){ return size === 'sm' ? ' tpl-grid--compact' : (size === 'lg' ? ' tpl-grid--lg' : ''); }; %>
<% var gridAttrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% if (it.items && it.items.length) { %>
  <div class="tpl-grid<%= gridSizeCls(cardSize) %><%= it.gridClassName ? ' ' + it.gridClassName : '' %>"<%~ gridAttrs(it.gridAttrs) %>>
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_media_card", Object.assign({ size: cardSize }, item)) %>
    <% }) %>
  </div>
<% } else { %>
  <% if (it.empty && it.empty.html !== undefined) { %><%~ it.empty.html %><% } else if (it.empty && it.empty.tpl) { %><%~ include(it.empty.tpl, it.empty.data || {}) %><% } else { %><%~ include("tpl_page_empty", { empty: it.empty }) %><% } %>
<% } %>
`;

/** 项目网格：接收 { items: ProjectCardItem[], addCard?: {...}, empty?: EmptyState | Slot, gridAttrs?, gridClassName? } */
export const tpl_project_grid = `
<% var projectItems = it.items || []; %>
<% var cardSize = it.size || 'md'; %>
<% var gridSizeCls = function(size){ return size === 'sm' ? ' tpl-grid--compact' : (size === 'lg' ? ' tpl-grid--lg' : ''); }; %>
<% var gridAttrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% if (projectItems.length || it.addCard) { %>
  <div class="tpl-grid<%= gridSizeCls(cardSize) %><%= it.gridClassName ? ' ' + it.gridClassName : '' %>"<%~ gridAttrs(it.gridAttrs) %>>
    <% if (it.addCard) { %>
      <%~ include("tpl_add_card", Object.assign({ size: cardSize }, it.addCard)) %>
    <% } %>
    <% projectItems.forEach(function(item){ %>
      <%~ include("tpl_project_card", Object.assign({ size: cardSize }, item)) %>
    <% }) %>
  </div>
<% } else { %>
  <% if (it.empty && it.empty.html !== undefined) { %><%~ it.empty.html %><% } else if (it.empty && it.empty.tpl) { %><%~ include(it.empty.tpl, it.empty.data || {}) %><% } else { %><%~ include("tpl_page_empty", { empty: it.empty }) %><% } %>
<% } %>
`;

/** 设计文件网格：接收 { items: DesignFileItem[], empty?: EmptyState | Slot, gridAttrs?, gridClassName? } */
export const tpl_design_grid = `
<% var cardSize = it.size || 'md'; %>
<% var gridSizeCls = function(size){ return size === 'sm' ? ' tpl-grid--compact' : (size === 'lg' ? ' tpl-grid--lg' : ''); }; %>
<% var gridAttrs = function(obj){ if (!obj) return ''; return Object.keys(obj).map(function(k){ return ' ' + k + '="' + String(obj[k]).split(String.fromCharCode(34)).join('&quot;') + '"'; }).join(''); }; %>
<% if (it.items && it.items.length) { %>
  <div class="tpl-grid<%= gridSizeCls(cardSize) %><%= it.gridClassName ? ' ' + it.gridClassName : '' %>"<%~ gridAttrs(it.gridAttrs) %>>
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_design_card", Object.assign({ size: cardSize }, item)) %>
    <% }) %>
  </div>
<% } else { %>
  <% if (it.empty && it.empty.html !== undefined) { %><%~ it.empty.html %><% } else if (it.empty && it.empty.tpl) { %><%~ include(it.empty.tpl, it.empty.data || {}) %><% } else { %><%~ include("tpl_page_empty", { empty: it.empty }) %><% } %>
<% } %>
`;

/** 旧项目项目卡：vg-cards cards-content-img。 */
export const tpl_project_card_v2 = `
<div class="vg-cards cards-content-img"<% if (it.uuid) { %> uuid="<%= it.uuid %>"<% } %>>
  <div class="cards-images-container">
    <div class="cards-img-images"<% if (it.cover) { %> style="background-image: url('<%= it.cover %>');"<% } %>></div>
  </div>
  <% if (it.icon) { %>
    <p class="cards-img-tip vg-avatar-bg avatar-size-sm not-bg" style="background-image: url('<%= it.icon %>');"></p>
  <% } %>
  <div class="cards-img-name">
    <p class="name mb-2"><%= it.name %></p>
    <p class="span">更新于：<span><%= it.updated_at || '' %></span></p>
  </div>
</div>
`;

/** 旧项目文件/文件夹卡：cards-content-files。 */
export const tpl_file_card = `
<div class="cards-content-files"<% if (it.uuid) { %> uuid="<%= it.uuid %>"<% } %> title="<%= it.title || '' %>" extra="<%= it.extra || '' %>" type="<%= it.type || 'file' %>">
  <p><img src="<%= it.cover || '' %>" alt=""></p>
  <p class="names"><%= it.name %></p>
  <div class="toolicons"><i class="vg-icon icon-dots"></i>
    <% if (it.actions && it.actions.length) { %>
      <div class="vg-dropdowns">
        <ul class="vg-dropdowns-content">
          <% it.actions.forEach(function(action){ %>
            <li class="vg-dropdowns-li<%= action.danger ? ' deletetxt' : '' %>"<% if (action.key) { %> data-action="<%= action.key %>"<% } %>><%= action.title %></li>
          <% }) %>
        </ul>
      </div>
    <% } %>
  </div>
</div>
`;

/** 旧项目新建项目卡。 */
export const tpl_project_add_card = `
<div role="button" tabindex="0" data-action="<%= it.key || 'create-project' %>">
  <div>
    <i class="vg-icon <%= it.icon || 'icon-plus' %>"></i>
    <p class="text mt-8"><%= it.title || '创建项目' %></p>
  </div>
</div>
`;
