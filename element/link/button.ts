// element/link/button.ts
export const button_tpl: string = `
   <button class="btn <%= it.btn_type || '' %> <%= it.btn_size || '' %>"><%= it.text || '' %></button>
`;
