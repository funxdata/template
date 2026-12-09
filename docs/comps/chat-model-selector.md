# chat-model-selector 模型选择

`comps/chat/composer/model-selector.ts` 提供 `tpl_chat_model_selector`：模型名称、上下文信息与下拉菜单。

## 数据

| 字段 | 说明 |
| --- | --- |
| `name` | 当前模型 |
| `options` | `ChatModel[]` |

## 效果

```html
<div class="vg-dropdowns-modules">
  <div class="vg-dropdowns-title">
    <button class="vg-btn btn-size-sm"><span class="mr-4">Fable 5.1</span><i class="vg-icon icon-down"></i></button>
  </div>
  <ul class="vg-dropdowns-content">
    <li class="vg-dropdowns-li"><span>Fable 5.1</span><span class="font-size-12 text-muted-foreground">1M ctx</span></li>
    <li class="vg-dropdowns-li"><span>Haiku 4.5</span><span class="font-size-12 text-muted-foreground">200k ctx</span></li>
  </ul>
</div>
```

点击代码块上方的「预览」按钮查看模型选择；展开下拉后选择模型会更新按钮上的名称。
