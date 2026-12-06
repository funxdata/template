// element/link/index.ts
// 与 @funxdata/pages 的模板语法保持一致：<%= %> 为转义插值。
/** 链接元素模板。 */
export const Link: string = `
  <a class="btn <%= it.type || '' %> <%= it.size || '' %>" href="<%= it.href || it.link || '' %>"><%= it.text || '' %></a>
`;
