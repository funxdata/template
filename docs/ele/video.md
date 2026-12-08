# video 视频

`element/video/index.ts` 提供 `tpl_video`：兼容 video.js 的 class，
但不引入 video.js 运行时。

## 用法

```ts
import { tpl_video } from "@funxdata/template/uiele";

const html = tpl.renderString(tpl_video, {
  src: "/video/demo.mp4",
  poster: "/video/poster.jpg",
  label: "产品介绍",
  tracks: [{ src: "/video/demo.zh.vtt", srclang: "zh", label: "中文字幕" }],
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `src` | 视频地址 |
| `poster` | 封面图 |
| `tracks` | 字幕轨道 `{ src, srclang?, label?, kind? }[]` |
| `label` | 可访问名称 |
| `controls` | 是否显示原生控制条，默认 true |

## 效果

```html
<div class="vg-video">
  <video class="video-js" controls preload="metadata" poster="/video/poster.jpg">
    <source src="/video/demo.mp4">
  </video>
</div>
```

点击代码块上方的「预览」按钮查看效果；示例视频源与封面会自动替换为可访问的演示资源，可直接播放。
