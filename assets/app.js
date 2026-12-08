const f=`
<div class="number">
    <span>\u5171<span id="pagination_total"><%= it.total %></span>\u4E2A</span>
    <div class="vg-paginations-pages pcol-8">
        <button class="vg-paginations-btn<%= it.amount === 1 || it.num === 1 ? ' disabled' : '' %>"
                id="pagination_front"
                type="button"
                <%= it.amount === 1 || it.num === 1 ? 'disabled' : '' %>>
            <i class="vg-icon icon-left"></i>
        </button>
        <input type="number" id="pagination_input" value="<%= it.num %>">
        <button class="vg-paginations-btn<%= it.amount === 1 || it.num === it.amount ? ' disabled' : '' %>"
                id="pagination_behind"
                type="button"
                <%= it.amount === 1 || it.num === it.amount ? 'disabled' : '' %>>
            <i class="vg-icon icon-right"></i>
        </button>
    </div>
    <span class="number">\u5408\u8BA1<span id="pagination_amount"><%= it.amount %></span>\u9875</span>
</div>
`,h=`
<% if (it.href) { %>
  <a class="vg-btn btn-size-<%= it.size || 'md' %><%= it.variant && it.variant !== 'default' ? ' btn-type-' + it.variant : '' %><%= it.disabled ? ' disabled' : '' %>"
     href="<%= it.disabled ? 'javascript:;' : it.href %>"
     data-action="<%= it.key %>"
     <% if (it.disabled) { %>aria-disabled="true" tabindex="-1"<% } %>>
    <% if (it.icon) { %><i class="vg-icon <%= it.icon %>"></i><% } %>
    <% if (it.title) { %><span><%= it.title %></span><% } %>
  </a>
<% } else { %>
  <button class="vg-btn btn-size-<%= it.size || 'md' %><%= it.variant && it.variant !== 'default' ? ' btn-type-' + it.variant : '' %>"
          type="button"
          data-action="<%= it.key %>"
          <% if (it.disabled) { %>disabled<% } %>>
    <% if (it.icon) { %><i class="vg-icon <%= it.icon %>"></i><% } %>
    <% if (it.title) { %><span><%= it.title %></span><% } %>
  </button>
<% } %>
`,b=`
<header class="tpl-page-header">
  <div class="tpl-page-heading">
    <h5 class="tpl-page-title"><%= it.title %></h5>
    <% if (it.subtitle) { %>
      <p class="tpl-page-subtitle"><%= it.subtitle %></p>
    <% } %>
  </div>
  <% if (it.actions && it.actions.length) { %>
    <div class="tpl-page-actions">
      <% it.actions.forEach(function(action){ %>
        <%~ include("tpl_action", action) %>
      <% }) %>
    </div>
  <% } %>
</header>
`,y=`
<div class="tpl-page-toolbar">
  <% if (it.search) { %>
    <%~ include("tpl_search", it.search) %>
  <% } %>

  <% if (it.filters && it.filters.length) { %>
    <% it.filters.forEach(function(filter){ %>
      <%~ include("tpl_action", filter) %>
    <% }) %>
  <% } %>

  <% if ((it.toolbarActions && it.toolbarActions.length) || it.pagination) { %>
    <div class="tpl-toolbar-right">
      <% if (it.toolbarActions && it.toolbarActions.length) { %>
        <% it.toolbarActions.forEach(function(action){ %>
          <%~ include("tpl_action", action) %>
        <% }) %>
      <% } %>
      <% if (it.pagination) { %>
        <%~ include("tpl_pagination", it.pagination) %>
      <% } %>
    </div>
  <% } %>
</div>
`,w=`
<div class="tpl-page-section-header">
  <h6 class="tpl-page-section-title"><%= it.title %></h6>
  <% if (it.extra) { %>
    <span class="tpl-page-section-extra"><%= it.extra %></span>
  <% } %>
</div>
`,_=`
<div class="tpl-empty">
  <i class="vg-icon <%= (it.empty && it.empty.icon) || 'icon-folder-off' %> tpl-empty-icon"></i>
  <p class="tpl-empty-title"><%= (it.empty && it.empty.title) || '\u6682\u65E0\u5185\u5BB9' %></p>
  <% if (it.empty && it.empty.description) { %>
    <p class="tpl-empty-desc"><%= it.empty.description %></p>
  <% } %>
</div>
`,x=`
<li class="tpl-setting-item" data-key="<%= it.key %>">
  <% if (it.avatar) { %>
    <span class="tpl-setting-avatar" style="background-image:url('<%= it.avatar %>')"></span>
  <% } %>

  <div class="tpl-setting-main">
    <p class="tpl-setting-title"><%= it.title %></p>
    <% if (it.value) { %>
      <p class="tpl-setting-desc"><span data-role="value"><%= it.value %></span></p>
    <% } %>
    <% if (it.description) { %>
      <p class="tpl-setting-desc"><%= it.description %></p>
    <% } %>
    <% if (it.input) { %>
      <input class="tpl-input tpl-setting-input"
             type="<%= it.input.type || 'text' %>"
             placeholder="<%= it.input.placeholder || '' %>"
             value="<%= it.input.value || '' %>">
    <% } %>
    <% if (it.accept) { %>
      <input class="tpl-setting-file" type="file" accept="<%= it.accept %>">
    <% } %>
  </div>

  <% if (it.button) { %>
    <div class="tpl-setting-actions">
      <%~ include("tpl_action", it.button) %>
    </div>
  <% } %>
</li>
`,k=`
<% if (it.items && it.items.length) { %>
  <ul class="tpl-setting-list">
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_setting_item", item) %>
    <% }) %>
  </ul>
<% } else { %>
  <%~ include("tpl_page_empty", { empty: it.empty }) %>
<% } %>
`,E=`
<div class="row rowcolumn flex1">
  <div class="row align-center prow-16 pcol-20 color-gray-800 h-60">
    <h5 class="h5 font-weight-lg"><%= it.title %></h5>
  </div>
  <div class="vg-card-tables row rowcolumn flex1 bg-gray-50 p-10 gap-10">
    <% if (it.tabs) { %><div class="bg-white prow-8 pcol-20 border-radius-lg"><%~ it.tabs %></div><% } %>
    <div class="manage-setting-content row rowcolumn flex1 bg-white p-20 border-radius-lg">
      <%~ it.toolbar || '' %>
      <%~ it.table %>
    </div>
  </div>
</div>
`,z=`
<aside class="tpl-app-aside">
  <div class="tpl-aside-logo">
    <a href="<%= it.home || '/' %>" title="<%= it.brand || 'home' %>">
      <img src="<%= it.logo %>" alt="<%= it.brand || 'logo' %>">
    </a>
  </div>

  <nav class="tpl-aside-menus">
    <% it.items.forEach(function(item){ %>
      <a class="tpl-aside-item <%= item.active ? 'is-active' : '' %>"
         href="<%= item.href %>"
         title="<%= item.title %>"
         <% if (item.active) { %>aria-current="page"<% } %>>
        <i class="vg-icon <%= item.icon %> tpl-aside-item-icon"></i>
        <span class="tpl-aside-item-title"><%= item.title %></span>
      </a>
    <% }) %>
  </nav>

  <% if (it.user) { %>
  <div class="tpl-aside-footer">
    <a class="vg-avatar border-radius-max" href="<%= it.user.href || '/setting' %>" title="<%= it.user.name || '' %>">
      <img src="<%= it.user.avatar || '' %>" alt="<%= it.user.name || '' %>">
    </a>
  </div>
  <% } %>
</aside>
`,A=`
<div class="tpl-tabs" role="tablist">
  <% it.items.forEach(function(item){ %>
    <% if (item.href) { %>
      <a class="tpl-tabs-item <%= item.active ? 'is-active' : '' %>"
         href="<%= item.href %>"
         role="tab"
         aria-selected="<%= item.active ? 'true' : 'false' %>"><%= item.title %></a>
    <% } else { %>
      <button class="tpl-tabs-item <%= item.active ? 'is-active' : '' %>"
              type="button"
              role="tab"
              data-tab="<%= item.key %>"
              aria-selected="<%= item.active ? 'true' : 'false' %>"><%= item.title %></button>
    <% } %>
  <% }) %>
</div>
`,S=`
<ul class="tpl-breadcrumbs">
  <% it.items.forEach(function(item, index){ %>
    <li>
      <% if (index > 0) { %><span class="tpl-breadcrumbs-sep">/</span><% } %>
      <% if (item.href && index < it.items.length - 1) { %>
        <a href="<%= item.href %>"><%= item.title %></a>
      <% } else { %>
        <span class="tpl-breadcrumbs-current"><%= item.title %></span>
      <% } %>
    </li>
  <% }) %>
</ul>
`,T=`
<ul class="vg-tabs<%= it.className ? ' ' + it.className : '' %>"<%= it.id ? ' id="' + it.id + '"' : '' %>>
  <% ;(it.items || []).forEach(function(item){ %>
    <li class="vg-tabs-li<%= item.active ? ' select' : '' %>"<%= item.key ? ' data-tab="' + item.key + '"' : '' %>>
      <% if (item.href) { %><a href="<%= item.href %>"><%= item.title %></a><% } else { %><%= item.title %><% } %>
    </li>
  <% }) %>
</ul>
`,j=`
<div class="tpl-card" data-id="<%= it.id %>"<% if (it.uuid) { %> data-uuid="<%= it.uuid %>"<% } %>>
  <% if (it.actions && it.actions.length) { %>
    <div class="tpl-card-tools">
      <div class="vg-dropdowns">
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-action="menu" title="\u66F4\u591A">
          <i class="vg-icon icon-dots"></i>
        </button>
        <ul class="vg-dropdowns-content hide">
          <% it.actions.forEach(function(action){ %>
            <li class="vg-dropdowns-li<%= action.variant === 'error' ? ' color-error' : '' %>"
                data-action="<%= action.key %>"><%= action.title %></li>
          <% }) %>
        </ul>
      </div>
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
        <p class="tpl-card-meta">\u66F4\u65B0\u4E8E <%= it.updated_at %></p>
      <% } %>
    </div>
    <% if (it.type_icon) { %>
      <span class="tpl-card-avatar" style="background-image:url('<%= it.type_icon %>')"></span>
    <% } %>
  </div>
</div>
`,L=`
<a class="tpl-card" href="<%= it.href || ('/workspace?puid=' + it.uuid) %>">
  <div class="tpl-card-cover"<% if (it.cover) { %> style="background-image:url('<%= it.cover %>')"<% } %>>
    <% if (it.cover) { %>
      <img src="<%= it.cover %>" alt="<%= it.name %>">
    <% } %>
  </div>
  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="<%= it.name %>"><%= it.name %></p>
      <% if (it.updated_at) { %>
        <p class="tpl-card-meta">\u66F4\u65B0\u4E8E <%= it.updated_at %></p>
      <% } %>
    </div>
    <% if (it.icon) { %>
      <span class="tpl-card-avatar" style="background-image:url('<%= it.icon %>')"></span>
    <% } %>
  </div>
</a>
`,q=`
<div class="tpl-card"<% if (it.uuid) { %> data-uuid="<%= it.uuid %>"<% } %>>
  <div class="tpl-card-cover"<% if (it.cover) { %> style="background-image:url('<%= it.cover %>')"<% } %>>
    <% if (it.icon_svg) { %>
      <span class="tpl-card-fileicon"><%~ it.icon_svg %></span>
    <% } %>
  </div>

  <div class="tpl-card-body">
    <div class="tpl-card-main">
      <p class="tpl-card-name" title="<%= it.name %>"><%= it.name %></p>
      <p class="tpl-card-meta">
        \u66F4\u65B0\u4E8E\uFF1A<span><%= it.updated_at_display || '' %></span>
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
`,$=`
<button class="tpl-add-card" type="button" data-action="<%= it.key %>">
  <i class="vg-icon <%= it.icon || 'icon-plus' %> tpl-add-card-icon"></i>
  <span class="tpl-add-card-text"><%= it.title %></span>
</button>
`,M=`
<% if (it.items && it.items.length) { %>
  <div class="tpl-grid">
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_media_card", item) %>
    <% }) %>
  </div>
<% } else { %>
  <%~ include("tpl_page_empty", { empty: it.empty }) %>
<% } %>
`,C=`
<% var projectItems = it.items || []; %>
<% if (projectItems.length || it.addCard) { %>
  <div class="tpl-grid">
    <% if (it.addCard) { %>
      <%~ include("tpl_add_card", it.addCard) %>
    <% } %>
    <% projectItems.forEach(function(item){ %>
      <%~ include("tpl_project_card", item) %>
    <% }) %>
  </div>
<% } else { %>
  <%~ include("tpl_page_empty", { empty: it.empty }) %>
<% } %>
`,N=`
<% if (it.items && it.items.length) { %>
  <div class="tpl-grid">
    <% it.items.forEach(function(item){ %>
      <%~ include("tpl_design_card", item) %>
    <% }) %>
  </div>
<% } else { %>
  <%~ include("tpl_page_empty", { empty: it.empty }) %>
<% } %>
`,I=`
<div class="vg-cards cards-content-img"<%= it.uuid ? ' uuid="' + it.uuid + '"' : '' %>>
  <div class="cards-images-container">
    <div class="cards-img-images"<% if (it.cover) { %> style="background-image: url('<%= it.cover %>');"<% } %>></div>
  </div>
  <% if (it.icon) { %>
    <p class="cards-img-tip vg-avatar-bg avatar-size-sm not-bg" style="background-image: url('<%= it.icon %>');"></p>
  <% } %>
  <div class="cards-img-name">
    <p class="name mb-2"><%= it.name %></p>
    <p class="span">\u66F4\u65B0\u4E8E\uFF1A<span><%= it.updated_at || '' %></span></p>
  </div>
</div>
`,H=`
<div class="cards-content-files"<%= it.uuid ? ' uuid="' + it.uuid + '"' : '' %> title="<%= it.title || '' %>" extra="<%= it.extra || '' %>" type="<%= it.type || 'file' %>">
  <p class="images"><img class="images-folder" src="<%= it.cover || '' %>" alt=""></p>
  <p class="names"><%= it.name %></p>
  <div class="toolicons"><i class="vg-icon icon-dots"></i>
    <% if (it.actions && it.actions.length) { %>
      <div class="vg-dropdowns">
        <ul class="vg-dropdowns-content">
          <% it.actions.forEach(function(action){ %>
            <li class="vg-dropdowns-li<%= action.danger ? ' deletetxt' : '' %>"<%= action.key ? ' data-action="' + action.key + '"' : '' %>><%= action.title %></li>
          <% }) %>
        </ul>
      </div>
    <% } %>
  </div>
</div>
`,D=`
<div class="pages-project-addproject" role="button" tabindex="0" data-action="<%= it.key || 'create-project' %>">
  <div class="addproject-container">
    <i class="vg-icon <%= it.icon || 'icon-plus' %>"></i>
    <p class="text mt-8"><%= it.title || '\u521B\u5EFA\u9879\u76EE' %></p>
  </div>
</div>
`,O=`
<label class="tpl-search">
  <i class="vg-icon icon-search tpl-search-icon"></i>
  <input id="<%= it.id || 'tpl_search' %>"
         type="search"
         placeholder="<%= it.placeholder || '\u641C\u7D22' %>"
         value="<%= it.value || '' %>"
         autocomplete="off">
</label>
`,P=`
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
`,G=`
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
`,B=`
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
      <%= it.buttonText || '\u4E0A\u4F20' %>
    </button>
    <input class="tpl-setting-file"
           type="file"
           accept="<%= it.accept || '.png,.jpg,.jpeg' %>">
  </div>
</div>
`,W=`
<li class="row align-center mb-20">
  <div class="label mr-20 font-size-14 color-gray-600 w-105 text-right"><%= it.label %></div>
  <div class="<%= it.className || 'flex1 row align-center gapcol-12' %>"><%~ it.input %></div>
  <div class="w-105 ml-20"></div>
</li>
`,Z=`
<div class="vg-input input-size-lg flex1">
  <input placeholder="<%= it.placeholder || '' %>"
         data-name="<%= it.name || '' %>"
         <%= it.value ? 'value="' + it.value + '"' : '' %>
         autocomplete="off">
</div>
`,R=`
<div class="vg-textarea">
  <textarea rows="<%= it.rows || 4 %>"
            class="vg-textarea-value"
            placeholder="<%= it.placeholder || '' %>"
            data-name="<%= it.name || '' %>"><%= it.value || '' %></textarea>
</div>
`,U=`
<div class="vg-dropdowns-modules flex1" data-name="<%= it.name || '' %>">
  <div class="vg-dropdowns-title select_title">
    <button class="vg-btn btn-block btn-size-lg text-left" type="button">
      <p class="mr-4 flex1 text-overflow" data-role="value"><%= it.value || it.placeholder || '\u8BF7\u9009\u62E9' %></p>
      <i class="vg-icon icon-down"></i>
    </button>
  </div>
  <ul class="vg-dropdowns-content hide">
    <% ;(it.options || []).forEach(function(option){ %>
      <li class="vg-dropdowns-li" data-value="<%= option.value %>"><%= option.title %></li>
    <% }) %>
  </ul>
</div>
`,J=`
<div class="flex1 row justify-start">
  <div class="vg-avatar set-avatar mr-20"<% if (it.src) { %> style="background-image:url('<%= it.src %>')"<% } %>></div>
  <div class="flex1 text-left color-gray-800">
    <button class="vg-btn btn-size-lg mb-12 mt-8" type="button" data-action="upload">
      <i class="vg-icon icon-plus mr-4"></i>
      <span class="text"><%= it.buttonText || '\u4E0A\u4F20\u56FE\u7247' %></span>
    </button>
    <% if (it.description) { %><p class="font-size-12 color-gray-600"><%= it.description %></p><% } %>
  </div>
</div>
`,F=`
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
`,K=`
<div class="item-footer row">
  <button class="vg-btn btn-type-brand mr-12" type="button" data-action="submit"><%= it.submitText || '\u4FDD\u5B58' %></button>
  <button class="vg-btn" type="button" data-action="cancel"><%= it.cancelText || '\u53D6\u6D88' %></button>
</div>
`,V=`
<div class="tables-set row mb-8">
  <div class="flex1 row align-center"><%~ it.left || '' %></div>
  <div class="vg-paginations"><%~ it.pagination || '' %></div>
</div>
`,Y=`
<% ;(it.actions || []).forEach(function(action){ %>
  <% if (action.href) { %>
    <a class="vg-btn btn-size-<%= action.size || 'sm' %><%= action.variant ? ' btn-type-' + action.variant : '' %> mr-8"
       href="<%= action.href %>"><%= action.title %></a>
  <% } else { %>
    <button class="vg-btn btn-size-<%= action.size || 'sm' %><%= action.variant ? ' btn-type-' + action.variant : '' %> mr-8"
            type="button"
            data-action="<%= action.key || '' %>"><%= action.title %></button>
  <% } %>
<% }) %>
`,Q=`
<% var rows = it.rows || []; %>
<% var showActions = it.showActions !== false && rows.some(function(row){ return row.actions && row.actions.length; }); %>
<div class="vg-tables rowcolumn flex-auto"<%= it.id ? ' id="' + it.id + '"' : '' %>>
  <div class="vg-tables-header">
    <% ;(it.columns || []).forEach(function(column){ %>
      <div class="tables-col<%= column.width ? ' ' + column.width : '' %><%= column.className ? ' ' + column.className : '' %>"><%= column.title %></div>
    <% }) %>
    <% if (showActions) { %><div class="tables-col tables-width-sm">\u64CD\u4F5C</div><% } %>
  </div>
  <div class="vg-tables-body">
    <div class="tables-body-scroller">
      <% if (!rows.length) { %>
        <div class="p-20 color-gray-500"><%= it.empty || '\u6682\u65E0\u6570\u636E' %></div>
      <% } else { %>
        <% rows.forEach(function(row){ %>
          <div class="tables-row pages-team-manage-row"<%= row.uuid ? ' data-uuid="' + row.uuid + '"' : '' %>>
            <% ;(row.cells || []).forEach(function(cell){ %>
              <div class="tables-col pages-team-manage-col<%= cell.className ? ' ' + cell.className : '' %>">
                <div class="team-manage-namestext flex-auto row align-center color-gray-800">
                  <% if (cell.image) { %>
                    <img class="w-60 h-60<%= cell.imageClass ? ' ' + cell.imageClass : '' %>" src="<%= cell.image %>" alt="">
                  <% } else if (cell.html) { %>
                    <%~ cell.html %>
                  <% } else { %>
                    <span class="font-size-14 text-overflow"><%= cell.text || '' %></span>
                  <% } %>
                </div>
              </div>
            <% }) %>
            <% if (showActions) { %>
              <div class="tables-col tables-width-sm">
                <div class="vg-dropdowns-modules" style="max-width:40px;">
                  <div class="vg-dropdowns-title">
                    <button class="vg-btn btn-icons" type="button"><i class="vg-icon icon-dots"></i></button>
                  </div>
                  <ul class="vg-dropdowns-content" style="max-width:40px;">
                    <% ;(row.actions || []).forEach(function(action){ %>
                      <li class="vg-dropdowns-li<%= action.danger ? ' deletetxt' : '' %>"
                          <%= action.key ? 'data-action="' + action.key + '"' : '' %>>
                        <% if (action.href) { %><a href="<%= action.href %>"><%= action.title %></a><% } else { %><%= action.title %><% } %>
                      </li>
                    <% }) %>
                  </ul>
                </div>
              </div>
            <% } %>
          </div>
        <% }) %>
      <% } %>
    </div>
  </div>
</div>
`,X=`
<div class="tpl-shell">
  <% if (it.asideTpl) { %>
    <aside class="tpl-shell-aside">
      <%~ include(it.asideTpl, it.asideData || {}) %>
    </aside>
  <% } %>

  <main class="tpl-shell-main">
    <%~ include(it.mainTpl, it.mainData || {}) %>
  </main>

  <% if (it.panelTpl) { %>
    <aside class="tpl-shell-panel">
      <%~ include(it.panelTpl, it.panelData || {}) %>
    </aside>
  <% } %>
</div>
`,tt=`
<div class="tpl-thread-message <%= it.role === 'user' ? 'is-user' : 'is-assistant' %>" data-role="<%= it.role %>">
  <div class="tpl-thread-bubble"><%~ it.content %></div>
  <% if (it.meta) { %>
    <p class="tpl-thread-meta"><%= it.meta %></p>
  <% } %>
</div>
`,it=`
<div class="tpl-thread">
  <% if (it.headerTpl) { %>
    <header class="tpl-shell-header">
      <%~ include(it.headerTpl, it.headerData || {}) %>
    </header>
  <% } %>

  <div class="tpl-thread-scroll">
    <div class="tpl-thread-stack">
      <% if (it.welcome) { %>
        <div class="tpl-thread-welcome">
          <h1 class="tpl-page-title"><%= it.welcome %></h1>
        </div>
      <% } %>

      <% ;(it.messages || []).forEach(function(message){ %>
        <%~ include("tpl_thread_message", message) %>
      <% }) %>
    </div>
  </div>

  <% if (it.composer) { %>
    <div class="tpl-thread-composer">
      <div class="tpl-thread-composer-box">
        <div class="tpl-thread-composer-input"
             contenteditable="true"
             role="textbox"
             data-placeholder="<%= it.composerPlaceholder || '\u8F93\u5165\u6D88\u606F' %>"></div>
        <div class="tpl-thread-composer-actions">
          <button class="vg-btn btn-size-sm" type="button" data-action="attach">
            <i class="vg-icon icon-plus"></i>
          </button>
          <button class="vg-btn btn-size-sm is-end" type="button" data-action="send">
            <i class="vg-icon icon-arrow-up"></i>
          </button>
        </div>
      </div>
    </div>
  <% } %>
</div>
`,et=`
<section class="vg-dialog-box" data-dialog="alert">
  <div class="vg-dialog" role="dialog" aria-modal="true">
    <div class="vg-dialog-header"><%= it.title || '\u63D0\u793A' %></div>
    <div class="vg-dialog-body">
      <p class="font-size-13 color-gray-700 line-height-lg"><%= it.message || '' %></p>
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn btn-type-brand" type="button" data-dialog-action="confirm">
        <%= it.confirmText || '\u786E\u5B9A' %>
      </button>
    </div>
  </div>
</section>
`,at=`
<section class="vg-dialog-box" data-dialog="confirm">
  <div class="vg-dialog" role="dialog" aria-modal="true">
    <div class="vg-dialog-header"><%= it.title || '\u786E\u8BA4\u64CD\u4F5C' %></div>
    <div class="vg-dialog-body">
      <p class="font-size-13 color-gray-700 line-height-lg"><%= it.message || '' %></p>
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn <%= it.danger ? 'btn-type-error' : 'btn-type-brand' %>"
              type="button" data-dialog-action="confirm"><%= it.confirmText || '\u786E\u5B9A' %></button>
      <button class="vg-btn" type="button" data-dialog-action="cancel"><%= it.cancelText || '\u53D6\u6D88' %></button>
    </div>
  </div>
</section>
`,st=`
<section class="vg-dialog-box" data-dialog="form">
  <div class="vg-dialog" role="dialog" aria-modal="true">
    <div class="vg-dialog-header"><%= it.title || '\u7F16\u8F91' %></div>
    <div class="vg-dialog-body">
      <% if (it.message) { %>
        <p class="font-size-13 color-gray-700 line-height-lg mb-12"><%= it.message %></p>
      <% } %>
      <% it.fields.forEach(function(field){ %>
        <div class="vg-input-group mb-16" data-field="<%= field.name %>">
          <% if (field.label) { %>
            <label class="font-size-13 color-gray-700"><%= field.label %></label>
          <% } %>
          <input class="vg-input"
                 type="<%= field.type || 'text' %>"
                 name="<%= field.name %>"
                 placeholder="<%= field.placeholder || '' %>"
                 value="<%= field.value || '' %>"
                 autocomplete="off"
                 <% if (field.accept) { %>accept="<%= field.accept %>"<% } %>>
          <p class="error-tip"></p>
        </div>
      <% }) %>
    </div>
    <div class="vg-dialog-footer">
      <button class="vg-btn btn-type-brand" type="button" data-dialog-action="confirm">
        <%= it.confirmText || '\u786E\u5B9A' %>
      </button>
      <button class="vg-btn" type="button" data-dialog-action="cancel">
        <%= it.cancelText || '\u53D6\u6D88' %>
      </button>
    </div>
  </div>
</section>
`,lt=`
<%~ include("tpl_dialog_form", it) %>
`,ot=`
    <div class="vg-aside-chatgpt-header row align-center h-auto pcol-10">
        <div class="chat-aside-logo">
            <div class="vg-aside-chatgpt-header-left flex1 row align-center h-100% pcol-8 border-radius-lg text-left">
                <div class="mr-6 row align-left w-auto">
                    <img width="28" src="https://book.funxdata.com/public/img/webmanage/logo-sm.png" alt="logo">
                </div>
            <button class="vg-aside-chatgpt-header-right row align-center justify-center h-36 w-36 ml-4 border-radius-lg">
                <i class="vg-icon icon-list font-size-18"></i>
            </button>
            </div>
        </div>
        <ul class="flex flex-col mt-4 space-y-1 px-2">
            <li>
                <div class="row align-center justify-center prow-8 pl-12 w-auto">
                    <i class="vg-icon icon-search font-size-16"></i><span>\u65B0\u5BF9\u8BDD\u6846</span>
                </div>
            </li>
            <li>
                <div class="row align-center justify-center prow-8 pl-12 w-auto">
                    <i class="vg-icon icon-search font-size-16"></i><span>\u641C\u7D22</span>
                </div> 
            </li>
            <li>
                <div class="row align-center justify-center prow-8 pl-12 w-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
                    </svg>
                    <span>Library</span>
                </div>
            </li>
        </ul>
    </div>
`,ct=`
    <div class="vg-aside-chatgpt-body row rowcolumn flex1 overflow-y">
        <div class="pcol-8 mt-2 mb-8 h-auto">
            <div class="row align-center">
                <div class="row align-center justify-center prow-8 pl-12 w-auto">
                    <i class="vg-icon icon-search font-size-16"></i>
                </div>
                <input class="row prow-6 pl-10 pr-16 font-size-14" placeholder="\u641C\u7D22">
                </div>
            </div>
        <div class="flex1 overflow-y set-scrollbar mrow-8 pl-8 text-left"></div>
    </div>
`,nt=`
    <div class="vg-aside-chatgpt-footer h-auto pcol-10">
        <button class="vg-aside-chatgpt-footer-button row align-center text-left pcol-14 prow-12 border-radius-xl">
            <div class="vg-avatar border-radius-max mr-12">
                <img src="https://book.funxdata.com/public/img/funxdata/website/feature-03.png" alt>
            </div>
            <div class="text-overflow white-space-nowrap"></div>
        </button>
    </div>
`,dt=`
<div class="pages-chatgpt-screen-header position-sticky top-0 prow-8 pcol-4 row align-center h-auto">
    <div class="row align-center pcol-16 pt-2">
        <div class="flex1">
            <div class="row">
                <button class="pages-chatgpt-screen-header-toggle row align-center justify-center h-36 w-36 mr-4 border-radius-lg hide" fxtag="showAside">
                    <i class="vg-icon icon-list font-size-18"></i>
                </button>
                <div class="vg-dropdowns-modules dropdowns-inline dropdowns-width-lg mr-8" fxtag="userModel">
                    <div class="vg-dropdowns-title">
                        <div class="hover-bg h-36 pcol-12 prow-6 row align-center font-size-14 border-radius-lg">
                            <p class="mr-4 flex1 text-overflow font-weight-xl">YFHJKSHKJ</p>
                            <i class="vg-icon icon-down ml-8"></i>
                        </div>
                    </div>
                    <ul class="vg-dropdowns-content hide" fxtag="select_content"></ul>
                </div>
            </div>
        </div>
    </div>
    <div class="row align-center w-auto">
        <div class="vg-dropdowns-modules dropdowns-inline dropdowns-width-lg">
            <div class="vg-dropdowns-title">
                <a class="hover-bg p-8 w-36 h-36 border-radius-lg">
                    <i class="vg-icon icon-dots font-size-20"></i>
                </a>
            </div>
            <ul class="vg-dropdowns-content hide"></ul>
        </div>
        <div class="vg-dropdowns-modules dropdowns-inline dropdowns-width-lg">
            <div class="vg-dropdowns-title vg-tooltip position-relative" attr-tooltip="\u5BF9\u8BDD\u9AD8\u7EA7\u8BBE\u7F6E" fxtag="select_title">
                <a class="hover-bg p-8 w-36 h-36 border-radius-lg">
                    <i class="vg-icon icon-setting-horizontal font-size-20"></i>
                </a>
            </div>
            <ul class="vg-dropdowns-content hide"></ul>
        </div>
    </div>
</div>
`,rt=`
<div class="pages-chatgpt-screen-body text-left flex1 overflow-y set-scrollbar">
    
</div>
`,pt=`
<div class="pages-chatgpt-screen-footer pb-24 h-auto mcol-auto w-100% prow-16 pcol-20">
    <%~ include("chat_input", it) %>
</div>
`,vt=`
    <div class="row align-end gap-12 text-left">
        <div class="border-radius-max mb-6">
            <button class="row align-center justify-center w-36 h-36 bg-white border-radius-max vg-tooltip tooltip-position-top" attr-tooltip="\u66F4\u591A" fxtag="addFiles">
                <i class="vg-icon icon-plus font-size-18"></i>
            </button>
        </div>
        <div class="pages-chatgpt-screen-footer-input row rowcolumn justify-end w-auto flex1 prow-6 pl-16 pr-8 bg-white">
            <div class="files-box row flex-wrap mt-10 mcol-4 mb-4"></div>
            <div class="row align-end w-auto flex1 ml-4">
                <div class="value-text-scrollbar row align-center w-auto flex1 overflow-y set-scrollbar h-36 pr-6 font-size-16 color-gray-900 text-left">
                    <p class="value-text w-100% word-break-all line-height-xl outline-none cursor-text" contenteditable="true" attr-placeholder="\u8F93\u5165\u6D88\u606F"></p>
                </div>
                <div>
                    <button class="row align-center justify-center w-36 h-36 border-radius-max position-relative vg-tooltip tooltip-position-top">
                        <i class="vg-icon icon-microphone font-size-20"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
`,gt=`
<ul class="vg-accordion">
  <% ;(it.items || []).forEach(function(item, index){ %>
    <% var panelId = 'accordion-' + (it.key || 'default') + '-' + index; %>
    <li class="vg-accordion-li<%= item.open ? ' select' : '' %><%= item.disabled ? ' disabled' : '' %>">
      <div class="vg-accordion-title"
           role="button"
           tabindex="<%= item.disabled ? -1 : 0 %>"
           aria-expanded="<%= item.open ? 'true' : 'false' %>"
           aria-controls="<%= panelId %>"
           <%= item.disabled ? 'aria-disabled="true"' : '' %>>
        <span class="name"><%= item.title %></span>
        <i class="vg-icon icon-down" aria-hidden="true"></i>
      </div>
      <div class="vg-accordion-content" id="<%= panelId %>"><%~ item.content %></div>
    </li>
  <% }) %>
</ul>
`,ut=`
<% var tag = it.href ? 'a' : 'span'; %>
<<%= tag %> class="vg-avatar<%= it.size ? ' ' + it.size : '' %>"
   <%= it.href ? 'href="' + it.href + '"' : '' %>
   <%= it.alt ? 'aria-label="' + it.alt + '"' : '' %>>
  <% if (it.src) { %>
    <img class="vg-avatar-bg" src="<%= it.src %>" alt="<%= it.alt || '' %>">
  <% } else { %>
    <span class="vg-avatar-bg"><%= it.text || '' %></span>
  <% } %>
</<%= tag %>>
`,mt=`
<div class="vg-drawers-container<%= it.open ? ' select' : '' %>"<%= it.open ? '' : ' aria-hidden="true"' %>>
  <div class="vg-drawers" role="dialog" aria-modal="true" tabindex="-1" aria-label="<%= it.title || '\u62BD\u5C49' %>">
    <div class="vg-drawers-header">
      <span><%= it.title || '' %></span>
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-drawer-close aria-label="\u5173\u95ED">
        <i class="vg-icon icon-close" aria-hidden="true"></i>
      </button>
    </div>
    <div class="vg-drawers-body"><%~ it.body %></div>
    <% if (it.footer) { %><div class="vg-drawers-footer"><%~ it.footer %></div><% } %>
  </div>
</div>
`,ft=`
<div class="vg-drawers-container">
  <div class="flex1" data-drawer-close></div>
  <div class="vg-drawers row rowcolumn">
    <div class="vg-drawers-header prow-12 pcol-20 bg-white">
      <p class="font-size-20 color-gray-900 font-weight-lg"><%= it.title || '' %></p>
    </div>
    <div class="vg-drawers-body p-10 flex1 overflow-hidden">
      <div class="overflow-y set-scrollbar h-100%"><%~ it.body %></div>
    </div>
    <% if (it.actions) { %>
      <div class="vg-drawers-footer prow-12 pcol-20 bg-white"><%~ it.actions %></div>
    <% } %>
  </div>
</div>
`,ht=`
<div class="vg-dropdown">
  <button class="vg-dropdown-title"
          type="button"
          aria-haspopup="menu"
          aria-expanded="<%= it.open ? 'true' : 'false' %>"
          <%= it.menuId ? 'aria-controls="' + it.menuId + '"' : '' %>>
    <span class="names"><%= it.trigger %></span>
    <i class="vg-icon icon-down" aria-hidden="true"></i>
  </button>

  <div class="vg-dropdown-content<%= it.open ? '' : ' hide' %>"
       role="menu"
       <%= it.menuId ? 'id="' + it.menuId + '"' : '' %>>
    <% ;(it.items || []).forEach(function(item){ %>
      <% if (item.dividerBefore) { %><div class="vg-dropdown-divider" role="separator"></div><% } %>
      <button class="vg-dropdown-li<%= item.danger ? ' deletetxt' : '' %><%= item.disabled ? ' disabled' : '' %>"
              type="button"
              role="menuitem"
              data-value="<%= item.value || '' %>"
              <%= item.disabled ? 'disabled aria-disabled="true"' : '' %>><%= item.label %></button>
    <% }) %>
  </div>
</div>
`,bt=`
<footer class="vg-footer">
  <% if (it.text) { %><span><%= it.text %></span><% } %>
  <% if (it.links && it.links.length) { %>
    <div class="vg-footer-links">
      <% it.links.forEach(function(link){ %>
        <a href="<%= link.href %>"><%= link.title %></a>
      <% }) %>
    </div>
  <% } %>
</footer>
`,yt=`
<div class="vg-frame-manager">
  <%~ include("tpl_module_steps", {
    steps: it.steps,
    current: it.current,
    key: it.key,
    actions: it.actions
  }) %>
  <div class="vg-frame-manager-body"><%~ it.content %></div>
</div>
`,wt=`
<header class="vg-headers-doc">
  <a class="logo" href="<%= it.href || '/' %>">
    <% if (it.logo) { %><img src="<%= it.logo %>" alt="<%= it.name || '' %>"><% } %>
    <% if (it.name) { %><span class="name"><%= it.name %></span><% } %>
  </a>

  <% if (it.nav && it.nav.length) { %>
    <nav class="nav">
      <% it.nav.forEach(function(item){ %>
        <a class="nav-li<%= item.active ? ' select' : '' %>"
           href="<%= item.href %>"
           <%= item.active ? 'aria-current="page"' : '' %>><%= item.title %></a>
      <% }) %>
    </nav>
  <% } %>

  <% if (it.actions) { %><div class="vg-headers-doc-actions"><%~ it.actions %></div><% } %>
</header>
`,_t=`
<div class="vg-headers-preview-container<%= it.menuOpen ? ' select' : '' %>">
  <div class="vg-headers-preview">
    <div class="vg-headers-preview-logo">
      <% if (it.logo) { %><img class="logo" src="<%= it.logo %>" alt="<%= it.name || '' %>"><% } %>
    </div>
    <div class="vg-headers-preview-title"><%= it.name || '' %></div>
  </div>
  <div class="vg-headers-preview-menu-box">
    <div class="vg-headers-preview-menu-container"><%~ it.menu || '' %></div>
  </div>
  <div class="vg-headers-preview-overlay" data-header-close></div>
</div>
`,xt=`
<main class="vg-main-doc">
  <div class="vg-mains<%= it.fluid ? ' vg-mains-fluid' : '' %>"><%~ it.body %></div>
</main>
`,kt=`
<ul class="vg-menus">
  <% ;(it.items || []).forEach(function(item){ %>
    <li class="vg-menus-li<%= item.active ? ' select' : '' %>">
      <a class="menus-bars"
         href="<%= item.href || 'javascript:;' %>"
         <%= item.active ? 'aria-current="page"' : '' %>>
        <% if (item.icon) { %><i class="vg-icon <%= item.icon %> icons" aria-hidden="true"></i><% } %>
        <span class="text"><%= item.title %></span>
      </a>
    </li>
  <% }) %>
</ul>
`,Et=`
<div class="vg-message message-<%= it.type || 'info' %><%= it.size === 'lg' ? ' message-size-lg' : '' %>"
     role="alert"><%= it.text %></div>
`,zt=`
<div class="vg-model3d"<%= it.label ? ' aria-label="' + it.label + '"' : '' %>>
  <% if (it.loading) { %>
    <div class="vg-model3d-loading">
      <i class="vg-icon icon-loading icon-spin" aria-hidden="true"></i>
      <span>\u52A0\u8F7D\u4E2D\u2026</span>
    </div>
  <% } %>
  <% if (it.poster) { %>
    <img class="vg-model3d-poster" src="<%= it.poster %>" alt="<%= it.label || '' %>">
  <% } %>
  <% if (it.fallback) { %>
    <div class="vg-model3d-fallback"><%= it.fallback %></div>
  <% } %>
</div>
`,At=`
<div class="vg-module-steps"<%= it.key ? ' id="' + it.key + '"' : '' %>>
  <ol class="vg-module-steps-list">
    <% ;(it.steps || []).forEach(function(step, index){ %>
      <% var state = step.status || (index === it.current ? 'current' : index < it.current ? 'done' : 'todo'); %>
      <li class="vg-module-steps-item <%= state %>"
          <%= state === 'current' ? 'aria-current="step"' : '' %>>
        <span class="vg-module-steps-index"><%= index + 1 %></span>
        <span class="vg-module-steps-title"><%= step.title %></span>
      </li>
    <% }) %>
  </ol>
  <% if (it.body) { %><div class="vg-module-steps-body"><%~ it.body %></div><% } %>
  <% if (it.actions) { %><div class="vg-module-steps-button"><div><%~ it.actions %></div></div><% } %>
</div>
`,St=`
<div class="vg-open-folder-container">
  <div class="vg-open-folder">
    <div class="vg-open-folder-content">
      <div class="vg-open-folder-content-header">
        <div class="btn-group">
          <button class="vg-btn btn-size-sm"
                  type="button"
                  data-action="up"
                  <%= it.canGoUp === false ? 'disabled aria-disabled="true"' : '' %>>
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
`,Tt=`
<% var max = it.max || 100; %>
<% var value = Math.max(0, Math.min(it.value || 0, max)); %>
<% var percent = Math.round(value / max * 100); %>
<% if (it.variant === 'circle') { %>
  <div class="vg-progress-circle-module"
       role="progressbar"
       aria-valuenow="<%= value %>"
       aria-valuemin="0"
       aria-valuemax="<%= max %>">
    <span class="vg-progress-circle-text"><%= percent %>%</span>
  </div>
<% } else { %>
  <div class="vg-progresss"
       role="progressbar"
       aria-valuenow="<%= value %>"
       aria-valuemin="0"
       aria-valuemax="<%= max %>">
    <div class="vg-progresss-bar"><div class="bar" style="width:<%= percent %>%"></div></div>
    <% if (it.label !== false) { %><span class="vg-progresss-text"><%= percent %>%</span><% } %>
  </div>
<% } %>
`,jt=`
<span class="vg-tooltip tooltip-position-<%= it.position || 'top' %>"
      <%= it.id ? 'id="' + it.id + '"' : '' %>
      data-tip="<%= it.content %>"><%~ it.trigger %></span>
`,Lt=`
<div class="vg-video">
  <video class="video-js"
         <%= it.controls !== false ? 'controls' : '' %>
         preload="metadata"
         <%= it.poster ? 'poster="' + it.poster + '"' : '' %>
         <%= it.label ? 'aria-label="' + it.label + '"' : '' %>>
    <source src="<%= it.src %>">
    <% ;(it.tracks || []).forEach(function(track){ %>
      <track kind="<%= track.kind || 'captions' %>"
             src="<%= track.src %>"
             srclang="<%= track.srclang || 'zh' %>"
             label="<%= track.label || '\u5B57\u5E55' %>">
    <% }) %>
  </video>
</div>
`,qt=`
<% var iconName = it.name || 'circle'; %>
<% var iconClass = iconName.indexOf('icon-') === 0 ? iconName : 'icon-' + iconName; %>
<i class="vg-icon <%= iconClass %><%= it.size ? ' ' + it.size : '' %><%= it.spin ? ' icon-spin' : '' %>"
   <% if (it.label) { %>role="img" aria-label="<%= it.label %>"<% } else { %>aria-hidden="true"<% } %>></i>
`,$t=`
<label class="vg-label<%= it.strong ? ' on-strong' : '' %><%= it.required ? ' vg-label-required' : '' %><%= it.disabled ? ' disabled' : '' %>"
       <% if (it.for) { %>for="<%= it.for %>"<% } %>
       <% if (it.disabled) { %>aria-disabled="true"<% } %>>
  <% if (it.strong) { %><span class="vg-label-strong"><%= it.strongText || '\u5FC5\u586B' %></span><% } %>
  <span><%= it.text %></span>
</label>
`,Mt=`
<% var images = it.images || (it.src ? [{ src: it.src, alt: it.alt, title: it.title }] : []); %>
<% var current = images[it.index || 0] || {}; %>
<div class="vg-image-preview<%= it.open ? '' : ' hidden' %>" role="dialog" aria-modal="true" aria-label="<%= it.title || '\u56FE\u7247\u9884\u89C8' %>">
  <div class="vg-image-preview-close"
       data-image-action="close"
       role="button"
       tabindex="0"
       aria-label="\u5173\u95ED">\xD7</div>

  <div class="vg-image-preview-img">
    <% if (it.pdf) { %>
      <div class="vg-pdf"><%~ it.pdfContent || '' %></div>
    <% } else { %>
      <img src="<%= current.src || '' %>" alt="<%= current.alt || current.title || '' %>">
    <% } %>
  </div>

  <div class="vg-image-preview-btn">
    <span class="reduce" data-image-action="zoom-out" role="button" tabindex="0" aria-label="\u7F29\u5C0F">\u2212</span>
    <span class="increase" data-image-action="zoom-in" role="button" tabindex="0" aria-label="\u653E\u5927">+</span>
    <% if (images.length > 1) { %>
      <span data-image-action="prev" role="button" tabindex="0" aria-label="\u4E0A\u4E00\u5F20">\u2039</span>
      <span data-image-action="next" role="button" tabindex="0" aria-label="\u4E0B\u4E00\u5F20">\u203A</span>
    <% } %>
  </div>

  <% if (it.sidebar) { %>
    <aside class="vg-image-preview-aside">
      <div class="vg-image-preview-aside-header"><%= current.title || it.title || '\u56FE\u7247\u4FE1\u606F' %></div>
      <div class="vg-image-preview-aside-body">
        <div class="text-item">
          <p class="title">\u8BF4\u660E</p>
          <p class="space"><%= it.sidebar %></p>
        </div>
      </div>
    </aside>
  <% } %>
</div>
`,Ct=`
<div class="pages-chatgpt-home row align-center h-100vh color-gray-900">
   <div class="vg-aside-chatgpt h-100%">
    <div class="vg-aside-chatgpt-content prow-10 row rowcolumn">
        <%~ include("chat_aside_header", it) %>

        <%~ include("chat_aside_body", it) %>
        <%~ include("chat_aside_footer", it) %>
    </div>
   </div>
   <div class="pages-chatgpt-screen row rowcolumn flex1 h-100% bg-gray-50">
    <%~ include("chat_screen_header", it) %>
    <%~ include("chat_screen_body", it) %>
    <%~ include("chat_screen_footer", it) %>
   </div>
</div>
`,Nt=`
<div class="tpl-app">
  <%~ include("tpl_app_aside", it.aside) %>
  <main class="tpl-app-main">
    <%~ include(it.page, it.pageData) %>
  </main>
</div>
`,It=`
<div class="tpl-page" data-page="material">
  <%~ include("tpl_page_header", it) %>
  <%~ include("tpl_page_toolbar", it) %>

  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <% if (it.tabs && it.tabs.length) { %>
        <div class="tpl-tabs-block">
          <%~ include("tpl_tabs", { items: it.tabs }) %>
        </div>
      <% } %>

      <%~ include("tpl_media_grid", { items: it.items, empty: it.empty }) %>
    </section>
  </div>
</div>
`,Ht=`
<div class="tpl-page" data-page="project">
  <%~ include("tpl_page_header", it) %>
  <%~ include("tpl_page_toolbar", it) %>

  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <%~ include("tpl_project_grid", { items: it.items, addCard: it.addCard, empty: it.empty }) %>
    </section>
  </div>
</div>
`,Dt=`
<div class="tpl-page" data-page="workspace">
  <%~ include("tpl_page_header", it) %>

  <div class="tpl-page-toolbar">
    <% if (it.tabs && it.tabs.length) { %>
      <%~ include("tpl_tabs", { items: it.tabs }) %>
    <% } %>

    <div class="tpl-toolbar-right">
      <% if (it.breadcrumbs && it.breadcrumbs.length) { %>
        <%~ include("tpl_breadcrumbs", { items: it.breadcrumbs }) %>
      <% } %>
      <% if (it.actions && it.actions.length) { %>
        <% it.actions.forEach(function(action){ %>
          <%~ include("tpl_action", action) %>
        <% }) %>
      <% } %>
    </div>
  </div>

  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <%~ include("tpl_design_grid", { items: it.files, empty: it.empty }) %>
    </section>
  </div>
</div>
`,Ot=`
<div class="tpl-page" data-page="setting">
  <%~ include("tpl_page_header", it) %>

  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <% if (it.tabs && it.tabs.length) { %>
        <div class="tpl-tabs-block">
          <%~ include("tpl_tabs", { items: it.tabs }) %>
        </div>
      <% } %>

      <%~ include("tpl_setting_list", { items: it.items, empty: it.empty }) %>
    </section>

    <% if (it.groups && it.groups.length) { %>
      <% it.groups.forEach(function(group){ %>
        <section class="tpl-page-section">
          <%~ include("tpl_section_header", group) %>
          <%~ include("tpl_setting_list", { items: group.items, empty: it.empty }) %>
        </section>
      <% }) %>
    <% } %>
  </div>
</div>
`,Pt=`
<header class="doc-header">
  <div class="doc-header-inner">
    <div class="doc-header-bar">
      <a class="doc-brand" href="#docs">
        <span class="doc-brand-badge">TPL</span>
        <span>@funxdata/template</span>
      </a>
      <div class="doc-header-right">
        <nav class="doc-nav">
          <% it.sections.forEach(function(section, index){ %>
            <a href="#doc-<%= section.key %>"
               data-nav="<%= section.key %>"
               class="<%= index === 0 ? 'is-active' : '' %>"><%= section.key %></a>
          <% }) %>
        </nav>
      </div>
    </div>
  </div>
</header>

<div class="doc-shell">
  <aside class="doc-aside">
    <div class="doc-aside-groups">
      <% it.sections.forEach(function(section){ %>
        <div class="doc-aside-group">
          <p class="doc-aside-group-title"><%= section.title %></p>
          <ul class="doc-aside-list">
            <% section.items.forEach(function(item, index){ %>
              <li>
                <a class="doc-aside-link" href="#doc-<%= section.key %>-<%= index %>"><%= item.name %></a>
              </li>
            <% }) %>
          </ul>
        </div>
      <% }) %>
    </div>
  </aside>

  <main class="doc-main">
    <div class="doc-content">
      <div class="markdown-body">
        <h1><%= it.title %></h1>
        <% if (it.subtitle) { %><p><%= it.subtitle %></p><% } %>

        <% it.sections.forEach(function(section){ %>
          <section id="doc-<%= section.key %>">
            <h2><%= section.title %></h2>
            <% if (section.extra) { %><p><%= section.extra %></p><% } %>

            <% section.items.forEach(function(item, index){ %>
              <article id="doc-<%= section.key %>-<%= index %>">
                <h3><%= item.name %></h3>
                <p><%= item.desc %></p>
                <% if (item.path) { %>
                  <p><code><%= item.path %></code></p>
                <% } %>
              </article>
            <% }) %>
          </section>
        <% }) %>
      </div>
    </div>
  </main>
</div>
`,Gt=`
<% var tabs = it.tabs && it.tabs.length ? include("tpl_vg_tabs", { items: it.tabs }) : ""; %>
<% var setting = include("tpl_table_setting", { actions: it.actions || [] }); %>
<% var pagination = it.pagination ? include("tpl_pagination", it.pagination) : ""; %>
<% var toolbar = include("tpl_table_set", { left: setting, pagination: pagination }); %>
<% var table = include("tpl_table", { columns: it.columns, rows: it.rows, empty: it.empty, showActions: it.showActions }); %>
<%~ include("tpl_list_page", { title: it.title, tabs: tabs, toolbar: toolbar, table: table }) %>
`,Bt=`
<% var body = (it.sections || []).map(function(section){ return include("tpl_form_section", section); }).join(""); %>
<% var actions = include("tpl_form_actions", { submitText: it.submitText, cancelText: it.cancelText }); %>
<%~ include("tpl_drawer_form", { title: it.title, body: body, actions: actions }) %>
`,Wt=`
<div class="row rowcolumn flex1 gap-10">
  <div class="vg-card">
    <div class="vg-card-body">
      <p class="vg-card-title"><%= it.welcome || '\u5DE5\u4F5C\u53F0' %></p>
      <% if (it.subtitle) { %><p class="vg-card-text"><%= it.subtitle %></p><% } %>
    </div>
  </div>

  <div class="row gap-10">
    <% ;(it.stats || []).forEach(function(stat){ %>
      <%~ include("tpl_statistic", stat) %>
    <% }) %>
  </div>

  <div class="row gap-10">
    <div class="vg-card">
      <div class="vg-card-body">
        <p class="vg-card-title">\u5FEB\u6377\u64CD\u4F5C</p>
        <div class="row gap-10">
          <% ;(it.quickActions || []).forEach(function(action){ %>
            <% if (action.href) { %>
              <a class="vg-btn btn-size-sm" href="<%= action.href %>"><%= action.title %></a>
            <% } else { %>
              <button class="vg-btn btn-size-sm" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
            <% } %>
          <% }) %>
        </div>
      </div>
    </div>

    <div class="vg-card">
      <div class="vg-card-body">
        <p class="vg-card-title">\u6700\u8FD1\u6D3B\u52A8</p>
        <ul>
          <% ;(it.activities || []).forEach(function(activity){ %>
            <li class="row align-center justify-space-between">
              <span><%= activity.title %></span>
              <span class="color-gray-500"><%= activity.time || '' %></span>
            </li>
          <% }) %>
        </ul>
      </div>
    </div>
  </div>
</div>
`,Zt=`
<div class="vg-card">
  <div class="vg-card-body text-center">
    <i class="vg-icon <%= it.status === 'error' ? 'icon-close' : 'icon-tip' %> font-size-20" aria-hidden="true"></i>
    <p class="font-size-20 font-weight-lg"><%= it.title %></p>
    <% if (it.description) { %><p class="vg-card-text"><%= it.description %></p><% } %>
    <% if (it.actions && it.actions.length) { %>
      <div class="row justify-center gap-10">
        <% ;it.actions.forEach(function(action){ %>
          <% if (action.href) { %>
            <a class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" href="<%= action.href %>"><%= action.title %></a>
          <% } else { %>
            <button class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
          <% } %>
        <% }) %>
      </div>
    <% } %>
  </div>
</div>
`,Rt=`
<div class="vg-card">
  <div class="vg-card-body text-center">
    <p class="font-size-24 font-weight-lg color-gray-500"><%= it.code || '404' %></p>
    <p class="font-size-20 font-weight-lg"><%= it.title %></p>
    <% if (it.description) { %><p class="vg-card-text"><%= it.description %></p><% } %>
    <% if (it.actions && it.actions.length) { %>
      <div class="row justify-center gap-10">
        <% ;it.actions.forEach(function(action){ %>
          <% if (action.href) { %>
            <a class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" href="<%= action.href %>"><%= action.title %></a>
          <% } else { %>
            <button class="vg-btn<%= action.variant ? ' btn-type-' + action.variant : '' %>" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
          <% } %>
        <% }) %>
      </div>
    <% } %>
  </div>
</div>
`,Ut=`
<div class="row rowcolumn flex1 gap-10">
  <div class="row align-center justify-space-between">
    <div>
      <p class="font-size-20 font-weight-lg"><%= it.title %></p>
      <% if (it.subtitle) { %><p class="font-size-14 color-gray-500"><%= it.subtitle %></p><% } %>
    </div>
    <% if (it.actions && it.actions.length) { %>
      <div class="row gap-10">
        <% ;it.actions.forEach(function(action){ %>
          <% if (action.href) { %>
            <a class="vg-btn btn-size-sm<%= action.variant ? ' btn-type-' + action.variant : '' %>" href="<%= action.href %>"><%= action.title %></a>
          <% } else { %>
            <button class="vg-btn btn-size-sm<%= action.variant ? ' btn-type-' + action.variant : '' %>" type="button" data-action="<%= action.key || '' %>"><%= action.title %></button>
          <% } %>
        <% }) %>
      </div>
    <% } %>
  </div>

  <div class="vg-card">
    <div class="vg-card-body">
      <ul>
        <% ;(it.items || []).forEach(function(item){ %>
          <li class="row align-center mb-12">
            <span class="w-105 color-gray-500"><%= item.label %></span>
            <span><%= item.value %></span>
          </li>
        <% }) %>
      </ul>
    </div>
  </div>
</div>
`,Jt=`
<% var value = it.value || 0; var max = it.max || 5; %>
<div class="vg-rate<%= it.disabled ? ' disabled' : '' %>"
     role="slider"
     tabindex="<%= it.disabled ? -1 : 0 %>"
     aria-valuenow="<%= value %>"
     aria-valuemin="0"
     aria-valuemax="<%= max %>"
     aria-label="<%= it.label || '\u8BC4\u5206' %>">
  <% for (var i = 1; i <= max; i++) { %>
    <% var active = i <= Math.floor(value); var half = !active && it.allowHalf && i - 0.5 <= value; %>
    <span class="vg-rate-item<%= active ? ' select' : '' %><%= half ? ' half' : '' %>" data-value="<%= i %>">
      <i class="vg-icon icon-star" aria-hidden="true"></i>
    </span>
  <% } %>
  <% if (it.showScore) { %><span class="vg-rate-text"><%= value %> \u5206</span><% } %>
  <% if (it.showText && it.texts && it.texts.length) { %><span class="vg-rate-text"><%= it.texts[Math.max(0, Math.ceil(value) - 1)] || '' %></span><% } %>
</div>
`,Ft=`
<div class="vg-card vg-statistic">
  <div class="vg-card-body">
    <div class="row align-center justify-space-between">
      <p class="vg-card-title"><%= it.title %></p>
      <% if (it.icon) { %><i class="vg-icon <%= it.icon %>" aria-hidden="true"></i><% } %>
    </div>
    <p class="font-size-20 font-weight-lg"><%= it.prefix || '' %><%= it.value %><%= it.suffix || '' %></p>
    <% if (it.trendText) { %>
      <p class="font-size-14 color-gray-500"><%= it.trendText %></p>
    <% } %>
    <% if (it.description) { %><p class="vg-card-text"><%= it.description %></p><% } %>
  </div>
</div>
`,Kt={material_tpl:It,project_tpl:Ht,workspace_tpl:Dt,setting_tpl:Ot,chattpl:Ct,docs_tpl:Pt,app_tpl:Nt,list_tpl:Gt,form_tpl:Bt,dashboard_tpl:Wt,result_tpl:Zt,exception_tpl:Rt,detail_tpl:Ut,tpl_action:h,tpl_page_header:b,tpl_page_toolbar:y,tpl_section_header:w,tpl_page_empty:_,tpl_setting_item:x,tpl_setting_list:k,tpl_app_aside:z,tpl_tabs:A,tpl_breadcrumbs:S,tpl_media_card:j,tpl_project_card:L,tpl_design_card:q,tpl_add_card:$,tpl_media_grid:M,tpl_project_grid:C,tpl_design_grid:N,tpl_search:O,tpl_input:P,tpl_form_row:G,tpl_upload_row:B,tpl_shell:X,tpl_thread:it,tpl_thread_message:tt,tpl_dialog_alert:et,tpl_dialog_confirm:at,tpl_dialog_form:st,tpl_dialog_input:lt,chat_aside_header:ot,chat_aside_body:ct,chat_aside_footer:nt,chat_screen_header:dt,chat_screen_body:rt,chat_screen_footer:pt,chat_input:vt,tpl_pagination:f,tpl_accordion:gt,tpl_avatar:ut,tpl_drawer:mt,tpl_dropdown:ht,tpl_footer:bt,tpl_frame_manager:yt,tpl_header:wt,tpl_header_preview:_t,tpl_main:xt,tpl_menus:kt,tpl_message:Et,tpl_model3d:zt,tpl_module_steps:At,tpl_open_folder:St,tpl_progress:Tt,tpl_tooltip:jt,tpl_video:Lt,tpl_icon:qt,tpl_label:$t,tpl_image_preview:Mt,tpl_list_page:E,tpl_vg_tabs:T,tpl_project_card_v2:I,tpl_file_card:H,tpl_project_add_card:D,tpl_field:W,tpl_field_input:Z,tpl_field_textarea:R,tpl_field_select:U,tpl_field_upload:J,tpl_form_section:F,tpl_form_actions:K,tpl_drawer_form:ft,tpl_table:Q,tpl_table_set:V,tpl_table_setting:Y,tpl_rate:Jt,tpl_statistic:Ft},Vt=a=>{const t=a.compile;if(!t)throw new Error("Tpl.compile is not available");for(const[i,e]of Object.entries(Kt)){const s=t.call(a,e);a.loadTemplate(i,s),a.loadTemplate(i,s,{async:!0})}},n=[{key:"guide",title:"Guide \u6307\u5357",items:[{key:"index",title:"\u6587\u6863\u5165\u53E3",path:"guide/index"},{key:"architecture",title:"\u4E09\u5C42\u7ED3\u6784",path:"guide/architecture"},{key:"standards",title:"\u9879\u76EE\u89C4\u8303",path:"guide/standards"},{key:"layout",title:"\u5E03\u5C40\u4F53\u7CFB",path:"guide/layout"},{key:"style-binding",title:"\u6837\u5F0F\u5951\u7EA6",path:"guide/style-binding"},{key:"publishing",title:"\u53D1\u5E03\u6D41\u7A0B",path:"guide/publishing"}]},{key:"ele",title:"Ele \u5143\u7D20",items:[{key:"link",title:"Link / button",path:"ele/link"},{key:"icon",title:"icon \u56FE\u6807",path:"ele/icon"},{key:"label",title:"label \u8868\u5355\u6807\u7B7E",path:"ele/label"},{key:"images",title:"images \u56FE\u7247\u9884\u89C8",path:"ele/images"},{key:"avatar",title:"avatar \u5934\u50CF",path:"ele/avatar"},{key:"loading",title:"loading \u52A0\u8F7D",path:"ele/loading"},{key:"model3d",title:"model3d 3D",path:"ele/model3d"},{key:"progress",title:"progress \u8FDB\u5EA6",path:"ele/progress"},{key:"tooltip",title:"tooltip \u63D0\u793A",path:"ele/tooltip"},{key:"video",title:"video \u89C6\u9891",path:"ele/video"},{key:"rate",title:"rate \u8BC4\u5206",path:"ele/rate"}]},{key:"comps",title:"Comps \u7EC4\u4EF6",items:[{key:"page",title:"page \u9875\u9762\u9AA8\u67B6",path:"comps/page"},{key:"nav",title:"nav \u5BFC\u822A",path:"comps/nav"},{key:"card",title:"card \u5361\u7247",path:"comps/card"},{key:"form",title:"form \u8868\u5355",path:"comps/form"},{key:"dialog",title:"dialog \u5BF9\u8BDD\u6846",path:"comps/dialog"},{key:"layout",title:"layout \u5E03\u5C40",path:"comps/layout"},{key:"chat",title:"chat \u804A\u5929",path:"comps/chat"},{key:"chat-input",title:"chat-input \u8F93\u5165",path:"comps/chat-input"},{key:"pagination",title:"pagination \u5206\u9875",path:"comps/pagination"},{key:"select",title:"select \u9009\u62E9",path:"comps/select"},{key:"message",title:"message \u63D0\u793A",path:"comps/message"},{key:"formate",title:"formate \u683C\u5F0F\u5316",path:"comps/formate"},{key:"utils",title:"utils \u5DE5\u5177",path:"comps/utils"},{key:"accordion",title:"accordion \u6298\u53E0",path:"comps/accordion"},{key:"drawer",title:"drawer \u62BD\u5C49",path:"comps/drawer"},{key:"dropdown",title:"dropdown \u4E0B\u62C9",path:"comps/dropdown"},{key:"footer",title:"footer \u9875\u811A",path:"comps/footer"},{key:"frame-manager",title:"frame-manager \u6846\u67B6",path:"comps/frame-manager"},{key:"header",title:"header \u9875\u5934",path:"comps/header"},{key:"main",title:"main \u4E3B\u5185\u5BB9",path:"comps/main"},{key:"menus",title:"menus \u83DC\u5355",path:"comps/menus"},{key:"module",title:"module \u6B65\u9AA4",path:"comps/module"},{key:"open-folder",title:"open-folder \u76EE\u5F55",path:"comps/open-folder"},{key:"table",title:"table \u8868\u683C",path:"comps/table"},{key:"field",title:"field \u8868\u5355\u5B57\u6BB5",path:"comps/field"},{key:"statistic",title:"statistic \u7EDF\u8BA1",path:"comps/statistic"}]},{key:"template",title:"Template \u9875\u9762",items:[{key:"app",title:"app \u5E94\u7528\u58F3",path:"template/app"},{key:"material",title:"material \u7D20\u6750",path:"template/material"},{key:"project",title:"project \u9879\u76EE",path:"template/project"},{key:"workspace",title:"workspace \u5DE5\u4F5C\u533A",path:"template/workspace"},{key:"setting",title:"setting \u8BBE\u7F6E",path:"template/setting"},{key:"docs",title:"docs \u6587\u6863\u9875",path:"template/docs"},{key:"chat",title:"chat \u804A\u5929\u9875",path:"template/chat"},{key:"list",title:"list \u5217\u8868\u9875",path:"template/list"},{key:"form",title:"form \u8868\u5355\u9875",path:"template/form"},{key:"dashboard",title:"dashboard \u5DE5\u4F5C\u53F0",path:"template/dashboard"},{key:"result",title:"result \u7ED3\u679C\u9875",path:"template/result"},{key:"exception",title:"exception \u5F02\u5E38\u9875",path:"template/exception"},{key:"detail",title:"detail \u8BE6\u60C5\u9875",path:"template/detail"}]}],Yt={material:"template/material",project:"template/project",workspace:"template/workspace",setting:"template/setting",docs:"guide/index"},r=document.getElementById("app"),g=globalThis.marked,c=globalThis.GlobalPagesRouter,d=globalThis.TplToHtml;if(d)try{Vt(d)}catch{}const Qt=a=>{const t=n.find(i=>i.items.some(e=>e.path===a))??n[0];return`
    <div class="doc-aside-group">
      <p class="doc-aside-group-title">${t.title}</p>
      <ul class="doc-aside-list">
        ${t.items.map(i=>`
          <li>
            <a class="doc-aside-link ${i.path===a?"is-active":""}"
               href="/${i.path}"
               ${i.path===a?'aria-current="page"':""}>${i.title}</a>
          </li>`).join("")}
      </ul>
    </div>`},Xt=a=>`
<header class="doc-header">
  <div class="doc-header-inner">
    <div class="doc-header-bar">
      <a class="doc-brand" href="/guide/index">
        <img src="https://uicdn.funxdata.com/assets/logo_piksel.png" alt="funxdata" />
        <span class="doc-brand-badge">GUI</span>
        <span>@funxdata/template</span>
      </a>
      <div class="doc-header-right">
        <nav class="doc-nav">
          ${n.map(t=>{const i=a.startsWith(`${t.key}/`);return`<a href="/${t.items[0].path}"
                       data-nav="${t.key}"
                       class="${i?"is-active":""}">${t.key}</a>`}).join("")}
        </nav>
        <div class="doc-actions">
          <a href="https://github.com/funxdata/template"
             target="_blank"
             rel="noreferrer"
             class="doc-icon-link"
             aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.864-.013-1.695-2.782.602-3.369-1.337-3.369-1.337-.454-1.151-1.11-1.458-1.11-1.458-.908-.618.069-.606.069-.606 1.003.07 1.531 1.027 1.531 1.027.892 1.524 2.341 1.084 2.91.828.092-.643.35-1.083.636-1.332-2.22-.251-4.555-1.107-4.555-4.927 0-1.088.39-1.979 1.029-2.675-.103-.252-.446-1.266.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0 1 12 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.372.202 2.386.1 2.638.64.696 1.028 1.587 1.028 2.675 0 3.83-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.332-.012 2.407-.012 2.734 0 .267.18.577.688.48 3.97-1.32 6.833-5.054 6.833-9.458C22 6.463 17.522 2 12 2Z"></path></svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</header>

<div class="doc-shell">
  <aside class="doc-aside">
    <div class="doc-aside-groups">${Qt(a)}</div>
  </aside>
  <main class="doc-main" id="doc-main">
    <div class="doc-content">
      <div class="markdown-body" id="doc-body"><p>\u52A0\u8F7D\u4E2D\u2026</p></div>
    </div>
  </main>
</div>`,ti=["vg-image-preview","vg-dialog","vg-drawers","vg-open-folder","vg-headers-preview-container","vg-loading","vg-message"],ii=a=>Array.from(a.querySelectorAll("*")).some(t=>ti.some(i=>t.classList.contains(i))||t.style.position==="fixed"),ei=a=>{for(const t of a.querySelectorAll("pre > code.language-html")){const i=t.parentElement;if(!i)continue;const e=document.createElement("div");e.className="doc-preview",e.hidden=!0,e.innerHTML=t.textContent??"";const s=document.createElement("button");s.type="button",s.className="vg-btn btn-size-sm",s.textContent="\u9884\u89C8",s.addEventListener("click",()=>{const l=e.hidden;e.hidden=!l,s.textContent=l?"\u6536\u8D77\u9884\u89C8":"\u9884\u89C8";const o=e.querySelector(".vg-image-preview");l?(o&&(o.hidden=!1),ii(e)&&e.classList.add("doc-preview-stage")):(o&&(o.hidden=!0),e.classList.remove("doc-preview-stage"))}),i.before(s),i.before(e)}},u=new Set(n.flatMap(a=>a.items.map(t=>t.path))),ai=(a,t)=>{for(const i of a.querySelectorAll('a[href$=".md"]')){const e=i.getAttribute("href")??"";if(/^https?:/.test(e))continue;const l=new URL(e,`http://local/${t}`).pathname.replace(/^\/+/,"").replace(/\.md$/,"");u.has(l)&&i.setAttribute("href",`/${l}`)}},si="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",li=a=>{a.querySelectorAll("img").forEach((t,i)=>{const e=t.getAttribute("src")||"";(!e||e.startsWith("/")&&!e.startsWith("//"))&&(t.src=`https://picsum.photos/seed/funxdata-${i+1}/800/600`)}),a.querySelectorAll("video").forEach(t=>{const i=t.querySelector("source"),e=i?.getAttribute("src")||"";i&&(!e||e.startsWith("/"))&&(i.src=si,t.load());const s=t.getAttribute("poster")||"";(!s||s.startsWith("/"))&&(t.poster="https://picsum.photos/seed/funxdata-video/800/450")})},oi=a=>{a.querySelectorAll("a").forEach(t=>{t.addEventListener("click",i=>i.preventDefault())}),a.querySelectorAll(".vg-accordion-li").forEach(t=>{const i=t.querySelector(".vg-accordion-content");i&&(i.hidden=!t.classList.contains("select"))}),a.querySelectorAll(".vg-accordion-title").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-accordion-li");if(!i)return;const e=i.classList.toggle("select");t.setAttribute("aria-expanded",e?"true":"false");const s=i.querySelector(".vg-accordion-content");s&&(s.hidden=!e)})}),a.querySelectorAll(".vg-dropdown-title").forEach(t=>{t.addEventListener("click",()=>{const e=t.closest(".vg-dropdown")?.querySelector(".vg-dropdown-content");if(!e)return;const s=e.classList.toggle("hide")===!1;t.setAttribute("aria-expanded",s?"true":"false")})}),a.querySelectorAll(".vg-dropdowns-title").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-dropdowns-modules, .vg-dropdowns")?.querySelector(".vg-dropdowns-content");i&&i.classList.toggle("hide")})}),a.querySelectorAll(".vg-tabs a, .vg-tabs button").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-tabs");i&&(i.querySelectorAll(".select").forEach(e=>e.classList.remove("select")),t.classList.add("select"))})}),a.querySelectorAll(".vg-menus-li").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-menus");i&&(i.querySelectorAll(".select").forEach(e=>e.classList.remove("select")),t.classList.add("select"))})}),a.querySelectorAll("[data-drawer-close]").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-drawers-container");i&&(i.hidden=!0)})}),a.querySelectorAll(".vg-dialog-box").forEach(t=>{t.querySelectorAll(".vg-dialog-header .vg-icon, .vg-dialog-footer .vg-btn").forEach(i=>{i.addEventListener("click",()=>{t.hidden=!0})})}),a.querySelectorAll(".vg-image-preview").forEach(t=>{t.querySelectorAll("[data-image-action]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.imageAction;if(e==="close"){t.hidden=!0,t.closest(".doc-preview")?.classList.remove("doc-preview-stage");return}const s=t.querySelector(".vg-image-preview-img img");if(!s)return;const l=Number(s.dataset.zoom||"1");if(e==="zoom-in"||e==="zoom-out"){const o=e==="zoom-in"?Math.min(l+.2,3):Math.max(l-.2,.4);s.dataset.zoom=String(o),s.style.transform=`scale(${o})`}})})}),a.querySelectorAll(".vg-message").forEach(t=>{t.style.cursor="pointer",t.addEventListener("click",()=>t.remove())}),a.querySelectorAll(".vg-rate").forEach(t=>{const i=Array.from(t.querySelectorAll(".vg-rate-item")),e=s=>{t.setAttribute("aria-valuenow",String(s)),i.forEach((o,m)=>{const v=m<s;o.classList.toggle("select",v),o.style.color=v?"#f7ba2a":""});const l=t.querySelector(".vg-rate-text");l&&(l.textContent=`${s} \u5206`)};i.forEach(s=>{s.addEventListener("click",()=>e(Number(s.dataset.value||"0")))}),e(Number(t.getAttribute("aria-valuenow")||"0"))}),a.querySelectorAll(".vg-paginations-btn").forEach(t=>{t.addEventListener("click",()=>{if(t.hasAttribute("disabled"))return;const i=t.closest(".vg-paginations")?.querySelector("input");if(!i)return;const e=t.querySelector(".icon-left")?-1:1;i.value=String(Math.max(1,Number(i.value||"1")+e))})}),a.querySelectorAll(".vg-headers-preview-overlay").forEach(t=>{t.addEventListener("click",()=>{const i=t.closest(".vg-headers-preview-container");i&&i.classList.remove("select")})})},ci=async a=>{for(const t of a.querySelectorAll(".doc-preview")){if(d){const i=Array.from(t.querySelectorAll("[data-tpl]"));for(const e of i){const s=e.dataset.tpl;if(s)try{const l=JSON.parse(e.dataset.data||"{}");e.outerHTML=await d.renderAsync(s,l)}catch{e.textContent=`\u6A21\u677F\u6E32\u67D3\u5931\u8D25\uFF1A${s}`}}}li(t),oi(t)}};let p=0;const ni=async a=>{const t=++p,i=document.getElementById("doc-body"),e=document.getElementById("doc-main");if(i)try{const s=await fetch(`/docs/${a}.md`);if(!s.ok)throw new Error(`${s.status} ${s.statusText}`);const l=await s.text(),o=await g.parse(l);if(t!==p)return;i.innerHTML=o,ei(i),await ci(i),ai(i,a),e&&(e.scrollTop=0)}catch(s){if(t!==p)return;i.innerHTML=`<h1>\u6587\u6863\u52A0\u8F7D\u5931\u8D25</h1>
      <p><code>docs/${a}.md</code></p>
      <p>${String(s)}</p>`}},di=a=>{for(const t of n){const i=t.items.find(e=>e.path===a);if(i)return i.title}return"\u6A21\u677F\u6587\u6863"},ri=async a=>{document.title=`${di(a)} \xB7 @funxdata/template`,r.innerHTML=Xt(a),await ni(a)};if(!g)r.innerHTML=`<main class="doc-main doc-main--centered">
    <div class="doc-content"><div class="markdown-body">
      <h1>marked \u672A\u52A0\u8F7D</h1>
      <p>\u8BF7\u68C0\u67E5 index.html \u4E2D\u7684 marked \u811A\u672C\u662F\u5426\u53EF\u8BBF\u95EE\u3002</p>
    </div></div>
  </main>`;else if(!c)r.innerHTML=`<main class="doc-main doc-main--centered">
    <div class="doc-content"><div class="markdown-body">
      <h1>\u8DEF\u7531\u672A\u52A0\u8F7D</h1>
      <p>\u8BF7\u68C0\u67E5 index.html \u4E2D\u7684 router.js \u662F\u5426\u53EF\u8BBF\u95EE\u3002</p>
    </div></div>
  </main>`;else{for(const s of n)for(const l of s.items){const o=c.on(`/${l.path}`,l.title);o&&(o.hook=()=>ri(l.path))}const a=c.search("/");a&&(a.hook=async()=>{await c.replace("/guide/index")});const t=c.on("/*","\u672A\u627E\u5230");t&&(t.hook=async()=>{await c.replace("/guide/index")});const i=location.hash.replace(/^#\/?/,""),e=Yt[i]??i;i&&u.has(e)?c.navigate(`/${e}`):c.init()}
