/** tpl_chat_thread_list */
export const tpl_chat_thread_list = `
<aside class="tpl-chat-thread-list flex flex-col gap-2 p-3 bg-background border" aria-label="会话列表">
  <div class="flex items-center justify-between">
    <span class="font-medium">对话</span>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="new-thread" aria-label="新建对话">
      <i class="vg-icon icon-plus" aria-hidden="true"></i>
    </button>
  </div>
  <input class="vg-input input-size-sm" placeholder="搜索对话" data-chat-action="search-thread">
  <div class="flex flex-col gap-2">
    <% ;(it.items || []).forEach(function(item){ %>
      <%~ include("tpl_chat_thread_list_item", item) %>
    <% }) %>
  </div>
</aside>
`;
