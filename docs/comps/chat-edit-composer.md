# chat-edit-composer 编辑消息

`comps/chat/message/edit-composer.ts` 提供 `tpl_chat_edit_composer`：编辑用户消息、提示丢弃回复、保存/取消。

## 数据

| 字段 | 说明 |
| --- | --- |
| `value` | 当前内容 |
| `discardedReplies` | 保存后将丢弃的回复数 |

## 效果

```html
<div class="tpl-chat-edit-composer flex flex-col gap-2 p-2 border rounded-lg" data-chat-edit-composer>
  <textarea class="vg-textarea-value" rows="3" aria-label="编辑消息" data-chat-edit-input>解释 composer 如何保存草稿。</textarea>
  <p class="font-size-12 text-muted-foreground">保存后将丢弃 3 条回复</p>
  <div class="flex justify-end gap-2">
    <button class="vg-btn btn-size-sm" type="button" data-chat-action="cancel-edit">取消</button>
    <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="save-edit">保存</button>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看编辑消息结构；保存会写回消息气泡，取消直接关闭。
用户消息操作栏的编辑按钮可以打开这个编辑器。
