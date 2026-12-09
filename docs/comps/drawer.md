# drawer 抽屉

`comps/feedback/drawer/tpl.ts` 提供 `tpl_drawer`：遮罩 + 内容容器，适合侧边持续编辑。

## 用法

```ts
import { tpl_drawer } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_drawer, {
  title: "筛选条件",
  body: "<p>表单内容</p>",
  footer: '<button class="vg-btn">重置</button><button class="vg-btn btn-type-brand">应用</button>',
  open: true,
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `title` | 抽屉标题 |
| `body` | 内容 HTML（插槽） |
| `footer` | 底部操作 HTML（插槽） |
| `side` | `start` / `end` |
| `open` | 展开态，追加 `select` |

根节点包含 `role="dialog"`、`aria-modal="true"`、`tabindex="-1"`；
关闭按钮输出 `data-drawer-close`，由行为层绑定。

## 效果

```html
<div class="vg-drawers-container">
  <div class="vg-drawers" role="dialog" aria-modal="true" tabindex="-1">
    <div class="vg-drawers-header">筛选条件</div>
    <div class="vg-drawers-body">表单 / 筛选内容</div>
    <div class="vg-drawers-footer">
      <button class="vg-btn">重置</button>
      <button class="vg-btn btn-type-brand">应用</button>
    </div>
  </div>
</div>
```
