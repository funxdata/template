/**
 * Chat 应用壳与消息渲染模板（由 dytescn/ui chat_ui 迁移而来）。
 *
 * 与 `comps/chat` 的默认演示模板区分：这里的模板保留 chat_ui 实际使用的
 * DOM 钩子（`data-chat-input`、`data-chat-attachment`、`data-message-id` 等），
 * 样式统一由 stylesheet 的 `funxchat.css` 提供，模板内不再写入 `<style>`。
 */

/** 会话侧栏外壳，内容由 chat_ui 的 slidebar 逻辑填充。 */
export const tpl_chat_sidebar_shell = `
<aside id="chat-slidebar" class="tpl-chat-thread-list flex flex-col gap-2 p-3 bg-background border" aria-label="会话列表">
  <div class="flex items-center justify-between">
    <span class="font-medium">对话</span>
    <a class="vg-btn btn-icons btn-size-sm" id="new_chat_btn" href="/chat" rel="external" aria-label="新建对话">
      <i class="vg-icon icon-plus" aria-hidden="true"></i>
    </a>
  </div>
  <input class="vg-input input-size-sm" type="search" placeholder="搜索对话"
         aria-label="搜索对话" autocomplete="off" id="search_chat">
  <div class="chat-slidebar-info flex flex-col gap-2 flex-1 overflow-y-auto" data-chat-thread-items></div>
</aside>
`;

/** 顶栏外壳，内容由 header 逻辑填充。 */
export const tpl_chat_header_shell = `
<header id="chat-header" class="tpl-chat-thread-header flex items-center justify-between p-3 border"></header>
`;

/** 底部输入区外壳。 */
export const tpl_chat_composer_shell = `
<div id="chat-footer" class="shrink-0"></div>
`;

/** 单条消息分发：按 role 选择用户消息 / 工具卡片 / 助手消息模板。 */
export const tpl_chat_message_dispatch = `
<% if (it.role === 'user') { %>
  <%~ include("tpl_chat_user_msg", it) %>
<% } else if (it.role === 'tool') { %>
  <%~ include("tpl_chat_tool_msg", it) %>
<% } else { %>
  <%~ include("tpl_chat_assistant_msg", it) %>
<% } %>
`;

/** 工具调用 / 设备执行结果卡片。 */
export const tpl_chat_tool_msg = `
<div class="flex justify-start" data-role="tool" data-message-id="<%= it.messageId %>">
  <article class="tpl-chat-tool-call flex flex-col gap-2" data-status="<%= it.toolStatus || 'ok' %>">
    <div class="flex items-center gap-2">
      <i class="vg-icon icon-task" aria-hidden="true"></i>
      <span class="text-sm font-medium"><%= it.toolTitle || '工具调用' %></span>
      <% if (it.toolMeta) { %><span class="font-size-12"><%= it.toolMeta %></span><% } %>
    </div>
    <% if (it.toolCommand) { %>
      <div class="tpl-chat-flow-call-row">
        <span class="tpl-chat-flow-label">命令</span>
        <pre><code><%= it.toolCommand %></code></pre>
      </div>
    <% } %>
    <% if (it.toolOutput) { %>
      <div class="tpl-chat-flow-call-row">
        <span class="tpl-chat-flow-label">输出</span>
        <pre><%= it.toolOutput %></pre>
      </div>
    <% } %>
  </article>
</div>
`;

/** 聊天输入区（含附件区、输入框、发送按钮）。 */
export const tpl_chat_form = `
<div class="tpl-chat-composer p-3 border">
  <div class="flex flex-col gap-2 p-3 border rounded-xl bg-background">
    <div class="flex flex-wrap gap-2" data-chat-attachments></div>
    <textarea class="vg-textarea-value" rows="2"
              aria-label="输入消息"
              data-chat-input
              data-chat-enter="send"
              data-chat-max-height="220"
              placeholder="发送信息... ( / 插件)"></textarea>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <button class="vg-btn btn-icons btn-size-sm" type="button"
                data-chat-action="attach" aria-label="添加附件">
          <i class="vg-icon icon-paperclip" aria-hidden="true"></i>
        </button>
      </div>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button"
              data-chat-action="send" aria-label="发送消息" disabled>发送</button>
    </div>
  </div>
</div>
`;

/** 用户消息气泡。 */
export const tpl_chat_user_msg = `
<div class="flex justify-end" data-role="user" data-message-id="<%= it.messageId %>" data-chat-files="<%= it.filesJson || '[]' %>">
  <article class="tpl-chat-message flex flex-col gap-2" data-role="user">
    <div class="flex items-center justify-end gap-2">
      <span class="text-sm font-medium">你</span>
      <span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">U</span></span>
    </div>
    <div class="tpl-chat-bubble" data-chat-bubble>
      <% if (it.content) { %><div data-chat-text><%~ it.content %></div><% } %>
      <% if (it.files) { %><div class="tpl-chat-message-files"><%~ it.files %></div><% } %>
    </div>
    <div class="tpl-chat-action-bar flex items-center justify-end gap-2">
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="copy" aria-label="复制" title="复制">
        <i class="vg-icon icon-copy" aria-hidden="true"></i>
      </button>
    </div>
  </article>
</div>
`;

/** 助手消息气泡（支持 flow 面板、pending 占位与 Markdown 正文）。 */
export const tpl_chat_assistant_msg = `
<div class="flex justify-start" data-role="assistant" data-message-id="<%= it.messageId %>">
  <article class="tpl-chat-message flex flex-col gap-2" data-role="assistant">
    <div class="flex items-center gap-2">
      <span class="vg-avatar avatar-size-sm"><span class="vg-avatar-bg">AI</span></span>
      <span class="text-sm font-medium">助手</span>
      <% if (it.duration) { %>
        <span class="font-size-12 text-muted-foreground"><%= it.duration %></span>
      <% } %>
    </div>
    <% if (it.flowHtml) { %><%~ it.flowHtml %><% } %>
    <% if (it.pending) { %>
      <div class="tpl-chat-loading flex items-center gap-2">
        <i class="vg-icon icon-loading" aria-hidden="true"></i>
        <span><%= it.content %></span>
      </div>
    <% } else { %>
      <div class="tpl-chat-bubble markdown-body" data-chat-bubble>
        <%~ it.content %>
      </div>
    <% } %>
    <div class="tpl-chat-action-bar flex items-center gap-2">
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="copy" aria-label="复制" title="复制">
        <i class="vg-icon icon-copy" aria-hidden="true"></i>
      </button>
      <button class="vg-btn btn-icons btn-size-sm" type="button" data-chat-action="regenerate" aria-label="重新生成" title="重新生成">
        <i class="vg-icon icon-anew" aria-hidden="true"></i>
      </button>
    </div>
  </article>
</div>
`;

/** 顶栏内容（侧栏开关、标题、归档）。 */
export const tpl_chat_header_bar = `
<button id="chat-sidebar-toggle" class="vg-btn btn-icons btn-size-sm flex" type="button" aria-label="隐藏侧栏" title="隐藏侧栏">
  <i class="vg-icon icon-layout-left" aria-hidden="true"></i>
</button>
<div class="flex items-center gap-2 min-w-0 flex-1">
  <span id="chat-header-title" class="font-medium truncate cursor-pointer" title="点击修改标题"><%= it.title %></span>
</div>
<button id="chat-header-archive-btn" class="vg-btn btn-icons btn-size-sm" type="button" aria-label="归档对话">
  <i class="vg-icon icon-archive" aria-hidden="true"></i>
</button>
`;

/** 会话列表分组与条目。 */
export const tpl_chat_slidebar = `
<div class="flex flex-col gap-0.5">
  <% it.groups.forEach(function(group){ %>
  <div class="font-size-12 text-muted-foreground px-2 pt-2"><%= group.label %></div>
  <% group.sessions.forEach(function(session){ %>
  <div class="relative group" data-thread-id="<%= session.id %>">
    <a class="tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg text-left w-100% <%= session.id === it.currentUid ? 'is-active' : '' %>"
       href="/chat?uid=<%= session.id %>" rel="external"
       <%= session.id === it.currentUid ? 'aria-current="page"' : '' %>>
      <span class="text-sm text-overflow"><%= session.title %></span>
      <% if (session.time) { %><span class="font-size-12 text-muted-foreground"><%= session.time %></span><% } %>
    </a>
    <button class="chat-thread-more vg-btn btn-icons btn-size-sm absolute end-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
            type="button" data-thread-more="<%= session.id %>" aria-label="更多操作">
      <i class="vg-icon icon-dots" aria-hidden="true"></i>
    </button>
  </div>
  <% }) %>
  <% }) %>

  <% if (it.hasMore) { %>
  <button id="slidebar-load-more" class="vg-btn btn-size-sm flex h-8 items-center justify-center">
    加载更多
  </button>
  <% } %>
</div>
`;

/** 会话条目右键菜单（置顶 / 归档）。 */
export const tpl_chat_slidebar_menu = `
<div class="slidebar-context-menu tpl-chat-slidebar-menu bg-background border rounded-md py-1">
  <button class="flex w-full items-center px-3 py-1 text-sm text-foreground gap-x-1" data-action="pin">
    &nbsp;&nbsp;<%= it.is_pinned ? '取消置顶' : '置顶' %>
  </button>
  <button class="flex w-full items-center px-3 py-1 text-sm text-foreground gap-x-1" data-action="archive">
    &nbsp;&nbsp;<%= it.is_archived ? '取消归档' : '归档' %>
  </button>
</div>
`;
