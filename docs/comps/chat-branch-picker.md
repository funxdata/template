# chat-branch-picker 分支选择

`comps/chat/message/branch-picker.ts` 提供 `tpl_chat_branch_picker`：多版本回复切换。

## 数据

| 字段 | 说明 |
| --- | --- |
| `index` | 当前分支索引，从 0 开始 |
| `count` | 分支总数 |

## 效果

```html
<div class="tpl-chat-branch-picker flex items-center gap-2 font-size-12 text-muted-foreground">
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="branch-prev" aria-label="上一条"><i class="vg-icon icon-left" aria-hidden="true"></i></button>
  <span>1 / 3</span>
  <button class="vg-btn btn-icons btn-size-sm" data-chat-action="branch-next" aria-label="下一条"><i class="vg-icon icon-right" aria-hidden="true"></i></button>
</div>
```

点击代码块上方的「预览」按钮查看分支选择；预览中左右按钮可切换计数。
