/** 字幕轨道。 */
export type VideoTrack = {
  src: string;
  srclang?: string;
  label?: string;
  kind?: string;
};

/** 视频数据。 */
export type VideoData = {
  src: string;
  poster?: string;
  tracks?: VideoTrack[];
  label?: string;
  controls?: boolean;
};

/** 视频容器：兼容 video.js 的 class，但不引入 video.js 运行时。 */
export const tpl_video = `
<div class="vg-video">
  <video class="video-js"
         <%= it.controls !== false ? 'controls' : '' %>
         preload="metadata"
         <% if (it.poster) { %>poster="<%= it.poster %>"<% } %>
         <% if (it.label) { %>aria-label="<%= it.label %>"<% } %>>
    <source src="<%= it.src %>">
    <% ;(it.tracks || []).forEach(function(track){ %>
      <track kind="<%= track.kind || 'captions' %>"
             src="<%= track.src %>"
             srclang="<%= track.srclang || 'zh' %>"
             label="<%= track.label || '字幕' %>">
    <% }) %>
  </video>
</div>
`;
