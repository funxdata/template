/** tpl_chat_message_part */
export const tpl_chat_message_part = `
<% if (it.type === 'code') { %>
  <pre class="tpl-chat-code p-2 rounded-lg bg-gray-50 text-sm"><code class="language-<%= it.language || 'text' %>"><%= it.code %></code></pre>
<% } else if (it.type === 'image') { %>
  <img class="tpl-chat-image rounded-lg" src="<%= it.src %>" alt="<%= it.alt || '' %>">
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
