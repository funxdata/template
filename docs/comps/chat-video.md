# chat-video 视频

`comps/chat/message/video.ts` 提供 `tpl_chat_video`：对话内嵌视频播放器，
基于原生 `<video>`，按 16:9 固定比例占位。

## 数据

`ChatVideo`：

| 字段 | 说明 |
| --- | --- |
| `src` | 视频地址 |
| `type` | MIME 类型，如 `video/mp4` |
| `poster` | 封面图 |
| `title` | 标题与无障碍名称 |
| `caption` | 补充说明 |
| `controls` | 是否显示原生控制条，默认 `true` |
| `aspect` | `16-9`（默认）/ `4-3` / `auto` |
| `tracks` | 字幕轨道 `{ src, srclang?, label?, kind? }[]` |

## 效果

```html
<figure class="tpl-chat-video" data-chat-video>
  <div class="tpl-chat-video-frame">
    <video class="tpl-chat-video-player" controls preload="metadata" playsinline poster="/poster.jpg" aria-label="演示视频">
      <source src="/demo.mp4" type="video/mp4">
    </video>
  </div>
  <figcaption class="tpl-chat-video-caption">
    <span class="tpl-chat-video-title">演示视频</span>
    <span class="tpl-chat-video-desc">生成过程回放</span>
  </figcaption>
</figure>
```

## 说明

- 默认 16:9 固定比例，`data-aspect="4-3"` / `"auto"` 可切换；
- 不自动播放，保留原生 `controls`；业务可按需在播放结束时重渲染；
- 附件 `kind: "video"` 在附件卡片中使用 `icon-video` 图标。
