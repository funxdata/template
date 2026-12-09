/** tpl_chat_message */
export const tpl_chat_message = `
<div class="flex <%= it.role === 'user' ? 'justify-end' : 'justify-start' %>">
  <article class="tpl-chat-message flex flex-col gap-2" data-role="<%= it.role %>"<%= it.id ? ' data-message-id="' + it.id + '"' : '' %>>
    <div class="flex items-center gap-2">
      <% if (it.avatar) { %>
        <img class="vg-avatar avatar-size-sm" src="<%= it.avatar %>" alt="<%= it.name || it.role %>">
      <% } else { %>
        <span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg"><%= it.role === 'user' ? 'U' : it.role === 'system' ? 'S' : 'AI' %></span></span>
      <% } %>
      <span class="text-sm font-medium"><%= it.name || (it.role === 'user' ? '你' : it.role === 'system' ? '系统' : '助手') %></span>
      <% if (it.createdAt) { %><span class="font-size-12 text-muted-foreground"><%= it.createdAt %></span><% } %>
    </div>
    <div class="tpl-chat-bubble p-3 rounded-xl <%= it.role === 'user' ? 'bg-gray-50' : 'bg-background border' %>">
      <% if (it.parts && it.parts.length) { %>
        <% ;it.parts.forEach(function(part){ %>
          <%~ include("tpl_chat_message_part", part) %>
        <% }) %>
      <% } else { %>
        <p class="text-sm"><%= it.content || '' %></p>
      <% } %>
      <% if (it.attachments && it.attachments.length) { %>
        <div class="flex flex-col gap-2 mt-2">
          <% ;it.attachments.forEach(function(attachment){ %>
            <%~ include("tpl_chat_attachment", attachment) %>
          <% }) %>
        </div>
      <% } %>
    </div>
    <% if (it.role === 'assistant' && it.actions !== false) { %>
      <%~ include("tpl_chat_action_bar", it) %>
    <% } %>
    <% if (it.branches) { %><%~ include("tpl_chat_branch_picker", it.branches) %><% } %>
  </article>
</div>
`;
