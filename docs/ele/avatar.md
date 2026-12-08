# avatar 头像

`element/avatar/index.ts` 提供 `tpl_avatar`：图片 / 文字头像 + 尺寸参数。

## 用法

```ts
import { tpl_avatar } from "@funxdata/template/uiele";

const image = tpl.renderString(tpl_avatar, {
  src: "/avatar.png",
  alt: "funxdata",
  size: "avatar-size-lg",
});

const text = tpl.renderString(tpl_avatar, { text: "F", size: "avatar-size-md" });
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `src` | 图片地址；与 `text` 二选一 |
| `text` | 文字头像 |
| `size` | `avatar-size-*` |
| `href` | 有值时根节点为 `<a>` |
| `alt` | 可访问名称 |

## 效果

```html
<span class="vg-avatar avatar-size-lg">
  <span class="vg-avatar-bg">F</span>
</span>
<span class="vg-avatar avatar-size-md">
  <span class="vg-avatar-bg">funxdata</span>
</span>
```

点击代码块上方的「预览」按钮查看不同尺寸的头像效果。
