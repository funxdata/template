# skills 技能列表页

`template/skills/index.ts` 提供 `skills_tpl`：页头 + 手风琴列表。
每个条目的头部显示名称与简介，点击展开后在内容区渲染 Markdown 编辑模块。

## 数据

```ts
{
  title: string;
  subtitle?: string;
  actions?: Array<{ title: string; href?: string; key?: string; variant?: string }>;
  addAction?: PageAction | false; // 页头右侧添加按钮；默认「添加」，传 false 隐藏
  empty?: { title?: string; description?: string; icon?: string };
  items?: Array<{
    key?: string;
    name: string;       // 头部标题
    summary?: string;   // 头部简介
    content?: string;   // Markdown 源文
    html?: string;      // 预渲染的预览 HTML
    open?: boolean;     // 是否默认展开
    disabled?: boolean;
    readOnly?: boolean;
    rows?: number;      // 编辑区行数
    remove?: boolean;   // 标题最左侧删除按钮，默认显示；false 隐藏
    removeAction?: string; // 删除按钮 data-action，默认 delete-skill
  }>;
}
```

## 用法

```ts
import { skills_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(skills_tpl, {
  title: "Skills",
  subtitle: "项目内的开发规范与操作手册",
  items: [
    {
      key: "no-inline-style",
      name: "规范：模板只输出 class，不写内联样式",
      summary: "模板只输出 class 与结构，不写颜色值或内联样式",
      open: true,
      content: "# 规范\n\n- 模板只输出结构、class 与 `data-*`",
    },
  ],
});
```

- 页头右侧默认输出「添加」按钮（`data-action="add-skill"`，`icon-plus` + `brand` 变体），
  传入 `addAction: false` 可隐藏，或传自定义 `PageAction` 覆盖；
- 每个条目标题最左侧默认输出删除图标按钮（`icon-close` x 图标，`color-error` 红色，
  按钮 `mr-12` 拉开与标题文字的距离；`data-action="delete-skill"` 并带 `data-key`），
  传 `remove: false` 可隐藏，或传 `removeAction` 自定义 action；
- 头部：`tpl_accordion` 的 `title` 取 `name`，`desc` 取 `summary`；
- 内容：`tpl_markdown_editor`，内含「编辑 / 预览」标签、`textarea` 与预览区；
- 交互：展开/收起由 `.vg-accordion-title` 负责，编辑/预览切换由
  `[data-markdown-editor]` 内的 `data-tab` 负责，业务层或演示站 `bindPreview` 绑定。

## 效果

```html
<div class="tpl-page" data-page="skills">
  <header class="tpl-page-header">
    <div class="tpl-page-heading">
      <h5 class="tpl-page-title">Skills</h5>
      <p class="tpl-page-subtitle">项目内的开发规范与操作手册</p>
    </div>
    <div class="tpl-page-actions">
      <button class="vg-btn btn-size-md btn-type-brand" type="button" data-action="add-skill">
        <i class="vg-icon icon-plus"></i><span>添加</span>
      </button>
    </div>
  </header>
  <div class="tpl-page-body">
    <section class="tpl-page-section">
      <ul class="vg-accordion">
        <li class="vg-accordion-li select">
          <div class="vg-accordion-title" role="button" tabindex="0" aria-expanded="true">
            <button class="vg-btn btn-icons btn-size-sm mr-12" type="button" data-action="delete-skill" data-key="no-inline-style" title="删除" aria-label="删除">
              <i class="vg-icon icon-close color-error" aria-hidden="true"></i>
            </button>
            <div class="name">
              <div class="font-weight-lg">规范：模板只输出 class，不写内联样式</div>
              <div class="font-size-12 color-gray-500">模板只输出 class 与结构，不写颜色值或内联样式</div>
            </div>
            <i class="vg-icon icon-down" aria-hidden="true"></i>
          </div>
          <div class="vg-accordion-content">
            <div class="row rowcolumn gap-8" data-markdown-editor>
              <div class="tpl-tabs" role="tablist">
                <button class="tpl-tabs-item is-active" type="button" role="tab" data-tab="edit" aria-selected="true">编辑</button>
                <button class="tpl-tabs-item" type="button" role="tab" data-tab="preview" aria-selected="false">预览</button>
              </div>
              <div data-md-pane="edit">
                <div class="vg-textarea">
                  <textarea class="vg-textarea-value" rows="6" data-md-input># 规范&#10;&#10;- 模板只输出结构、class 与 data-*</textarea>
                </div>
              </div>
              <div class="markdown-body" data-md-pane="preview" data-md-preview hidden></div>
            </div>
          </div>
        </li>
      </ul>
    </section>
  </div>
</div>
```

点击代码块上方的「预览 /skills」按钮查看整页效果。
