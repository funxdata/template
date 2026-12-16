/** 抽屉出现位置。 */
export type DrawerPlacement = "start" | "end" | "top" | "bottom" | "fullscreen";

/** 抽屉尺寸：左右抽屉为宽度档位，上下抽屉为高度档位。 */
export type DrawerSize = "sm" | "md" | "lg";

/** 遮罩行为：true 可点击关闭；static 点击遮罩不关闭；false 不显示遮罩。 */
export type DrawerBackdrop = "true" | "static" | "false";

/** 抽屉数据。 */
export type DrawerData = {
  /** 抽屉 id；用于 aria-labelledby 与触发按钮关联。 */
  id?: string;
  /** 标题文案；为空时不渲染标题节点。 */
  title?: string;
  /** 内容 HTML（插槽）。 */
  body: string;
  /** 底部操作 HTML（插槽）。 */
  footer?: string;
  /** 出现位置，默认 end；兼容旧字段 side。 */
  placement?: DrawerPlacement;
  /** 兼容旧字段：start / end，等价于 placement。 */
  side?: "start" | "end";
  /** 尺寸档位：sm 窄 / md 中 / lg 宽。 */
  size?: DrawerSize;
  /** 遮罩行为，默认 true。 */
  backdrop?: DrawerBackdrop | boolean;
  /** 是否允许 Esc 关闭，默认 true。 */
  keyboard?: boolean;
  /** 是否允许背景滚动（backdrop=false 时以非模态打开），默认 false。 */
  scroll?: boolean;
  /** 底部 sheet 样式，配合 placement="bottom" 使用。 */
  sheet?: boolean;
  /** 半透明毛玻璃面板。 */
  translucent?: boolean;
  /** 跳过打开 / 关闭动画。 */
  instant?: boolean;
  /** 深色面板（局部深色外观）。 */
  dark?: boolean;
  /** 静态打开态：输出原生 dialog 的 open 属性，主要用于文档预览。 */
  open?: boolean;
  /** 标题节点 id；默认 `${id || 'vg-drawer'}-title`。 */
  labelledby?: string;
  /** 无标题时的 aria-label。 */
  ariaLabel?: string;
  /** 关闭按钮 aria-label，默认「关闭」。 */
  closeLabel?: string;
};

/**
 * 抽屉：基于原生 `<dialog>` 的侧边浮层，支持 start / end / top / bottom / fullscreen
 * 位置、尺寸、sheet、半透明、深色与无动画变体。
 *
 * 触发按钮可使用 `data-drawer-toggle` 或 `data-drawer-target` 指向抽屉 id；
 * 关闭按钮输出 `data-drawer-close`，由行为层绑定（打开用 `showModal()` / `show()`）。
 */
export const tpl_drawer = `
<% var drawerId = it.id || 'vg-drawer'; %>
<% var titleId = it.labelledby || (drawerId + '-title'); %>
<% var placementKey = it.placement || it.side || 'end'; %>
<% var placements = { start: 'vg-drawers--start', end: 'vg-drawers--end', top: 'vg-drawers--top', bottom: 'vg-drawers--bottom', fullscreen: 'vg-drawers--fullscreen' }; %>
<% var sizes = { sm: 'vg-drawers--sm', md: 'vg-drawers--md', lg: 'vg-drawers--lg' }; %>
<% var cls = 'vg-drawers ' + (placements[placementKey] || placements.end); %>
<% if (it.size && sizes[it.size]) { cls += ' ' + sizes[it.size]; } %>
<% if (it.sheet) { cls += ' vg-drawers--sheet'; } %>
<% if (it.translucent) { cls += ' vg-drawers--translucent'; } %>
<% if (it.instant) { cls += ' vg-drawers--instant'; } %>
<% if (it.dark) { cls += ' vg-drawers--dark'; } %>
<% var backdrop = it.backdrop === false ? 'false' : (it.backdrop === 'static' ? 'static' : (it.backdrop === 'false' ? 'false' : 'true')); %>
<% var keyboard = it.keyboard === false ? 'false' : 'true'; %>
<% var scroll = it.scroll === true ? 'true' : 'false'; %>
<dialog class="<%= cls %>" id="<%= drawerId %>"<% if (it.title) { %> aria-labelledby="<%= titleId %>"<% } else { %> aria-label="<%= it.ariaLabel || '抽屉' %>"<% } %> data-drawer-backdrop="<%= backdrop %>" data-drawer-keyboard="<%= keyboard %>" data-drawer-scroll="<%= scroll %>"<% if (it.open) { %> open<% } %>>
  <div class="vg-drawers-header">
    <% if (it.title) { %><h5 class="vg-drawers-title" id="<%= titleId %>"><%= it.title %></h5><% } %>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-drawer-close aria-label="<%= it.closeLabel || '关闭' %>">
      <i class="vg-icon icon-close" aria-hidden="true"></i>
    </button>
  </div>
  <div class="vg-drawers-body"><%~ it.body %></div>
  <% if (it.footer) { %><div class="vg-drawers-footer"><%~ it.footer %></div><% } %>
</dialog>
`;

/**
 * 旧项目编辑抽屉：`vg-drawers-container` + 遮罩 + header/body/footer。
 * body 通常放 `tpl_form_section`，actions 放 `tpl_form_actions`。
 */
export const tpl_drawer_form = `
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
`;
