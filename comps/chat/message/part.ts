/** tpl_chat_message_part */
export const tpl_chat_message_part = `
<% if (it.type === 'code') { %>
  <pre class="tpl-chat-code p-2 rounded-lg bg-gray-50 text-sm"><code class="language-<%= it.language || 'text' %>"><%= it.code %></code></pre>
<% } else if (it.type === 'image') { %>
  <%~ include("tpl_chat_image", it) %>
<% } else if (it.type === 'images') { %>
  <%~ include("tpl_chat_images", { images: it.images }) %>
<% } else if (it.type === 'video') { %>
  <%~ include("tpl_chat_video", it.video || it) %>
<% } else if (it.type === 'confirm') { %>
  <%~ include("tpl_chat_confirm", it.confirm || it) %>
<% } else if (it.type === 'file') { %>
  <%~ include("tpl_chat_attachment", it.attachment) %>
<% } else if (it.type === 'tool') { %>
  <%~ include("tpl_chat_tool_call", it.tool) %>
<% } else if (it.type === 'reasoning') { %>
  <%~ include("tpl_chat_reasoning", it.reasoning) %>
<% } else if (it.type === 'sources') { %>
  <%~ include("tpl_chat_sources", { sources: it.sources }) %>
<% } else { %>
  <p class="text-sm"><%= it.text %></p>
<% } %>
`;
