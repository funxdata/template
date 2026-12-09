# chat-loading 加载状态

`comps/chat/message/loading.ts` 提供 `tpl_chat_loading`：思考中 / 流式加载提示。

## 数据

| 字段 | 说明 |
| --- | --- |
| `text` | 加载文案，默认「正在思考…」 |

## 效果

```html
<div class="tpl-chat-loading flex items-center gap-2 p-2 text-sm text-muted-foreground">
  <i class="vg-icon icon-anew icon-spin"></i>
  <span>正在思考…</span>
</div>
```

点击代码块上方的「预览」按钮查看加载状态。
