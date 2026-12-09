/** tpl_chat_model_selector */
export const tpl_chat_model_selector = `
<div class="vg-dropdowns-modules">
  <div class="vg-dropdowns-title">
    <button class="vg-btn btn-size-sm" type="button">
      <span class="mr-4"><%= it.name || '模型' %></span>
      <i class="vg-icon icon-down" aria-hidden="true"></i>
    </button>
  </div>
  <ul class="vg-dropdowns-content hide">
    <% ;(it.options || []).forEach(function(model){ %>
      <li class="vg-dropdowns-li" data-model="<%= model.id || model.name %>">
        <span><%= model.name %></span>
        <% if (model.meta) { %><span class="font-size-12 text-muted-foreground"><%= model.meta %></span><% } %>
      </li>
    <% }) %>
  </ul>
</div>
`;
