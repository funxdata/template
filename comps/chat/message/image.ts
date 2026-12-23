/** tpl_chat_image */
export const tpl_chat_image = `
<figure class="tpl-chat-image" data-chat-image>
  <button class="tpl-chat-image-trigger" type="button"
          data-chat-action="preview-image"
          aria-label="预览图片<%= it.title || it.alt ? '：' + (it.title || it.alt) : '' %>">
    <img class="tpl-chat-image-img" src="<%= it.src %>"
         alt="<%= it.alt || it.title || '' %>"
         loading="lazy" decoding="async">
  </button>
  <% if (it.title || it.caption) { %>
    <figcaption class="tpl-chat-image-caption">
      <% if (it.title) { %><span class="tpl-chat-image-title"><%= it.title %></span><% } %>
      <% if (it.caption) { %><span class="tpl-chat-image-desc"><%= it.caption %></span><% } %>
    </figcaption>
  <% } %>
</figure>
`;

/** tpl_chat_images */
export const tpl_chat_images = `
<% var images = it.images || []; %>
<% if (images.length === 1) { %>
  <%~ include("tpl_chat_image", images[0]) %>
<% } else if (images.length > 1) { %>
  <div class="tpl-chat-images" data-chat-images data-count="<%= images.length %>">
    <% ;images.forEach(function(image){ %>
      <%~ include("tpl_chat_image", image) %>
    <% }) %>
  </div>
<% } %>
`;
