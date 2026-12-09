# chat-error 错误状态

`comps/chat/message/error.ts` 提供 `tpl_chat_error`：生成失败提示与重试按钮。

## 数据

| 字段 | 说明 |
| --- | --- |
| `message` | 错误文案 |

## 效果

```html
<div class="tpl-chat-error p-2 border rounded-lg" role="alert">
  <div class="flex items-center gap-2"><i class="vg-icon icon-tip"></i><span class="text-sm">生成失败，请重试。</span></div>
  <button class="vg-btn btn-size-sm mt-2" data-chat-action="retry">重试</button>
</div>
```

点击代码块上方的「预览」按钮查看错误状态；重试按钮会把错误替换成加载项。
