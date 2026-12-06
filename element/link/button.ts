// element/link/button.ts
/** 按钮元素模板。 */
export const button_tpl: string = `
   <button class="btn <%= it.btn_type || '' %> <%= it.btn_size || '' %>"><%= it.text || '' %></button>
`;
