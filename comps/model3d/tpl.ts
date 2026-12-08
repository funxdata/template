/** 3D 容器数据。 */
export type Model3DData = {
  /** 模型地址，交给业务脚本加载 */
  src?: string;
  /** 加载前占位图 */
  poster?: string;
  loading?: boolean;
  /** 降级文案 */
  fallback?: string;
  label?: string;
};

/** 3D 容器：只负责外层结构与加载/降级占位，不引入 3D 运行时。 */
export const tpl_model3d = `
<div class="vg-model3d"<%= it.label ? ' aria-label="' + it.label + '"' : '' %>>
  <% if (it.loading) { %>
    <div class="vg-model3d-loading">
      <i class="vg-icon icon-loading icon-spin" aria-hidden="true"></i>
      <span>加载中…</span>
    </div>
  <% } %>
  <% if (it.poster) { %>
    <img class="vg-model3d-poster" src="<%= it.poster %>" alt="<%= it.label || '' %>">
  <% } %>
  <% if (it.fallback) { %>
    <div class="vg-model3d-fallback"><%= it.fallback %></div>
  <% } %>
</div>
`;
