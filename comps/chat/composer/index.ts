/** tpl_chat_composer */
export const tpl_chat_composer = `
<div class="tpl-chat-composer p-3 border">
  <div class="flex flex-col gap-2 p-3 border rounded-xl bg-background">
    <% if (it.attachments && it.attachments.length) { %>
      <div class="flex flex-wrap gap-2">
        <% ;it.attachments.forEach(function(attachment){ %>
          <%~ include("tpl_chat_attachment", attachment) %>
        <% }) %>
      </div>
    <% } %>
    <textarea class="vg-textarea-value" rows="2"
              placeholder="<%= it.placeholder || '输入消息…' %>"
              data-chat-input><%= it.value || '' %></textarea>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="attach" aria-label="添加附件">
          <i class="vg-icon icon-plus" aria-hidden="true"></i>
        </button>
        <%~ include("tpl_chat_model_selector", it.model || { name: '模型' }) %>
        <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="voice" aria-label="语音输入">
          <i class="vg-icon icon-microphone" aria-hidden="true"></i>
        </button>
      </div>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="<%= it.streaming ? 'stop' : 'send' %>">
        <%= it.streaming ? '停止' : '发送' %>
      </button>
    </div>
  </div>
</div>
`;
