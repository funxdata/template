/** tpl_chat_video */
export const tpl_chat_video = `
<figure class="tpl-chat-video" data-chat-video<% if (it.aspect) { %> data-aspect="<%= it.aspect %>"<% } %>>
  <div class="tpl-chat-video-frame">
    <video class="tpl-chat-video-player"
           <%= it.controls === false ? '' : 'controls' %>
           preload="metadata"
           playsinline
           <% if (it.poster) { %>poster="<%= it.poster %>"<% } %>
           <% if (it.title) { %>aria-label="<%= it.title %>"<% } %>>
      <source src="<%= it.src %>"<% if (it.type) { %> type="<%= it.type %>"<% } %>>
      <% ;(it.tracks || []).forEach(function(track){ %>
        <track kind="<%= track.kind || 'captions' %>"
               src="<%= track.src %>"
               srclang="<%= track.srclang || 'zh' %>"
               label="<%= track.label || '字幕' %>">
      <% }) %>
    </video>
  </div>
  <% if (it.title || it.caption) { %>
    <figcaption class="tpl-chat-video-caption">
      <% if (it.title) { %><span class="tpl-chat-video-title"><%= it.title %></span><% } %>
      <% if (it.caption) { %><span class="tpl-chat-video-desc"><%= it.caption %></span><% } %>
    </figcaption>
  <% } %>
</figure>
`;
