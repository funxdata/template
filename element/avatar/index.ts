/** 头像数据。 */
export type AvatarData = {
  /** 图片地址；与 text 二选一 */
  src?: string;
  /** 文字头像 */
  text?: string;
  /** 尺寸类，如 avatar-size-lg */
  size?: string;
  /** 有值时根节点为 <a> */
  href?: string;
  /** 可访问名称 */
  alt?: string;
};

/** 头像：图片 / 文字 + 尺寸参数。 */
export const tpl_avatar = `
<% var tag = it.href ? 'a' : 'span'; %>
<<%= tag %> class="vg-avatar<%= it.size ? ' ' + it.size : '' %>"
   <% if (it.href) { %>href="<%= it.href %>"<% } %>
   <% if (it.alt) { %>aria-label="<%= it.alt %>"<% } %>>
  <% if (it.src) { %>
    <img class="vg-avatar-bg" src="<%= it.src %>" alt="<%= it.alt || '' %>">
  <% } else { %>
    <span class="vg-avatar-bg"><%= it.text || '' %></span>
  <% } %>
</<%= tag %>>
`;
