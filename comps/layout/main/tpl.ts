/** 主内容区数据。 */
export type MainData = {
  /** 内容 HTML（插槽） */
  body: string;
  /** 是否使用流式宽度 */
  fluid?: boolean;
};

/** 主内容区：`vg-main-doc` + `vg-mains`，与页头/页脚组成骨架。 */
export const tpl_main = `
<main class="vg-main-doc">
  <div class="vg-mains<%= it.fluid ? ' vg-mains-fluid' : '' %>"><%~ it.body %></div>
</main>
`;
