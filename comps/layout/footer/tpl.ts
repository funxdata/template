/** 页脚链接。 */
export type FooterLink = { title: string; href: string };

/** 页脚数据。 */
export type FooterData = {
  text?: string;
  links?: FooterLink[];
};

/** 页脚：`vg-footer`，与页头配套组成页面骨架。 */
export const tpl_footer = `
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
`;
