/** tpl_chat_thread */
export const tpl_chat_thread = `
<% var slots = it.slots || {}; %>
<% var renderSlot = function(slot, fallback){ if (!slot) return ''; if (slot.html !== undefined) return slot.html; if (slot.tpl) return include(slot.tpl, slot.data || fallback || {}); return ''; }; %>
<div class="tpl-chat-thread flex w-100% h-100% bg-background">
  <% if (slots.threadList) { %>
    <%~ renderSlot(slots.threadList, it) %>
  <% } else if (it.showThreadList !== false) { %>
    <%~ include("tpl_chat_thread_list", { items: it.threads || [] }) %>
  <% } %>
  <section class="flex flex-col flex-1">
    <% if (slots.header) { %>
      <%~ renderSlot(slots.header, it) %>
    <% } else { %>
      <%~ include("tpl_chat_thread_header", it.header || {}) %>
    <% } %>
    <div class="flex flex-col flex-1 gap-2 p-3 overflow-y set-scrollbar" data-chat-messages aria-live="polite">
      <% if (!it.messages || !it.messages.length) { %>
        <% if (slots.welcome) { %>
          <%~ renderSlot(slots.welcome, it) %>
        <% } else { %>
          <%~ include("tpl_chat_welcome", it.welcome || {}) %>
        <% } %>
      <% } else { %>
        <% ;it.messages.forEach(function(message){ %>
          <% var messageHtml = slots.message ? renderSlot(slots.message, message) : ''; %>
          <% if (messageHtml) { %>
            <%~ messageHtml %>
          <% } else { %>
            <%~ include("tpl_chat_message", message) %>
          <% } %>
        <% }) %>
      <% } %>
    </div>
    <% if (slots.composer) { %>
      <%~ renderSlot(slots.composer, it) %>
    <% } else { %>
      <%~ include("tpl_chat_composer", it.composer || {}) %>
    <% } %>
  </section>
</div>
`;
