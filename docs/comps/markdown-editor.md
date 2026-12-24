# markdown-editor Markdown 编辑模块

`comps/forms/markdown-editor/tpl.ts` 提供 `tpl_markdown_editor`：
「编辑 / 预览」标签 + `textarea` + Markdown 预览区。

## 数据

```ts
{
  name?: string;                  // textarea 的 name
  value?: string;                 // Markdown 源文
  preview?: string;               // 服务端预渲染的预览 HTML
  placeholder?: string;
  rows?: number;                  // 默认 8
  readOnly?: boolean;
  active?: "edit" | "preview";    // 默认激活的标签
}
```

## 用法

```ts
import { tpl_markdown_editor } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_markdown_editor, {
  name: "content",
  value: "# 标题\n\n- 列表项",
  rows: 8,
});
```

## 交互

模板只输出结构：

- `[data-markdown-editor]`：编辑模块根节点；
- `[data-md-input]`：Markdown 源文 `textarea`；
- `[data-md-pane="edit" | "preview"]`：编辑 / 预览面板；
- `[data-md-preview]`：预览容器（同时带 `.markdown-body`）；
- 标签按钮复用 `tpl_tabs`，带 `data-tab="edit" | "preview"`。

业务层或演示站的 `bindPreview` 负责标签切换，并在输入时用 `marked` 把源文
渲染进预览区；未加载 `marked` 时回退为纯文本。

## 效果

```html
<div class="row rowcolumn gap-8" data-markdown-editor>
  <div class="tpl-tabs" role="tablist">
    <button class="tpl-tabs-item is-active" type="button" role="tab" data-tab="edit" aria-selected="true">编辑</button>
    <button class="tpl-tabs-item" type="button" role="tab" data-tab="preview" aria-selected="false">预览</button>
  </div>
  <div data-md-pane="edit">
    <div class="vg-textarea">
      <textarea class="vg-textarea-value" rows="6" placeholder="输入 Markdown 内容" data-md-input># 标题&#10;&#10;- 列表项</textarea>
    </div>
  </div>
  <div class="markdown-body" data-md-pane="preview" data-md-preview hidden></div>
</div>
```

点击代码块上方的「预览」按钮查看效果。
