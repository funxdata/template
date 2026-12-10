# 页面结构接入需求：命名插槽、动作/卡片透传、chat 自定义 composer

- 目标仓库：`funxdata/template`（<https://github.com/funxdata/template/issues>）
- 线上 issue：<https://github.com/funxdata/template/issues/21>
- 提出方：`dytescn/ui`（chat_ui / init_ui / material_ui / plugins_ui / setting_ui / workspace_ui）
- 状态：**部分实现**（0.1.19 已发布；业务侧验证 4/6 通过，2 项待修复，线上 #21 保持 open）
- 参考版本：`@funxdata/template` 0.1.18
- 关联：本文是接入 6 个实际业务页面时发现的缺口汇总，不涉及样式（样式问题提交到 stylesheet）

## 背景

`dytescn/ui` 的 6 个 `web` 包已统一升级到 `@funxdata/template@0.1.18`，并在页面壳中
复用了 `tpl_page_header`、`tpl_search`、`tpl_vg_tabs`、`tpl_setting_list`、
`tpl_media_card`、`tpl_project_card`、`tpl_design_card`、`tpl_add_card`、`tpl_menus`。

业务页面普遍是“静态壳 + 运行时按 ID 填充”的结构（无限滚动、动态分类、动态 tab、
弹窗表单），现有整页模板和部分组件缺少插槽/透传能力，只能绕开整页模板、
手工组合组件。以下需求用于让后续页面可以直接使用 template 的组件。

---

## 1. 整页模板需要命名插槽

**现状**

`material_tpl` / `project_tpl` / `workspace_tpl` / `setting_tpl` 把页头、工具条、
网格、空状态写死在同一段模板里，只接受 `items` / `tabs` 数据，无法替换成
业务自己的动态容器。例如 material_ui 需要：

- `#tags-list`：运行时加载类型下拉；
- `#all-cards-content`：滚动加载，不能一次性传 `items`；
- `#search_manage`：搜索输入由业务 JS 绑定防抖。

**建议**

- 页面模板增加 `slots`（或 `bodyTpl` / `toolbarTpl`）字段，允许调用方用已注册模板
  替换整块内容；
- 或拆出可单独 include 的页面骨架：`tpl_page`、`tpl_page_body`、`tpl_page_section`，
  由业务自行组合；
- 至少允许为关键容器指定 `id` / `data-*`。

**验收**

- 不修改 template 模板字符串，仅通过 `pageData` 就能渲染出
  `<div id="all-cards-content" class="tpl-grid">` 这类动态容器；
- 文档给出 material_ui / workspace_ui 的接入示例。

## 2. `tpl_action` / `tpl_add_card` 需要透传 `id`、`className`、`data-*`

**现状**

- `tpl_add_card` 只输出 `data-action`，没有 `id`。workspace_ui 现有 JS 通过
  `#add_project` 绑定创建项目，只能改成 `[data-action="add_project"]`；
- `tpl_action` 同样没有 `id`，workspace_ui 的 `design_file_add`、material_ui 的
  行内操作按钮都需要稳定选择器；
- 业务还需要 `data-uuid`、`data-key` 等标记传给事件委托。

**建议**

在 `PageAction` / `tpl_add_card` 数据上增加可选：

```ts
id?: string;
className?: string;
attrs?: Record<string, string>; // 输出 data-* / aria-*
```

**验收**

- 渲染结果包含 `id="design_file_add"`、`data-uuid="..."`；
- 原有字段行为不变。

## 3. `tpl_page_toolbar` 需要任意插槽

**现状**

`tpl_page_toolbar` 只支持 `search`、`filters: PageAction[]`、`toolbarActions`、
`pagination`。material_ui / plugins_ui 的工具条左侧是“类型下拉 + 搜索”，
workspace_ui 的工具条右侧是“面包屑 + 添加按钮”，都无法用 `PageAction` 表达。

**建议**

- 增加 `leftTpl` / `rightTpl`（模板名 + 数据）或 `leftHtml` / `rightHtml`（已渲染 HTML）；
- 与第 1 条共用同一套插槽机制。

**验收**

- workspace_ui 可以把 `fxtag="file_bar"` 的 `<ul class="vg-breadcrumbs">` 作为
  `leftHtml` 传入，同时保留 `tpl_action` 的添加按钮。

## 4. `tpl_app_aside` 需要底部/额外插槽

**现状**

init_ui 的侧栏除了菜单，还有“当前设计软件选择器”（`#all-setting-info`、
`#design-soft-info`），`tpl_app_aside` 只有 `user` 一个底部区域，无法插入业务控件。

**建议**

- 增加 `footerTpl` / `footerData`，或 `extraTpl` 插槽；
- 文档说明 `logo` / `home` / `items` / `user` 之外的扩展方式。

**验收**

- init_ui 可以用 `tpl_app_aside` 渲染菜单，同时保留设计软件选择器。

## 5. chat 页需要可替换的 composer / thread body

**现状**

- `chattpl` / `tpl_chat_thread` 提供静态 `contenteditable` 输入区和固定消息结构；
- chat_ui 实际使用 assistant-ui 风格富文本编辑器、附件、模型选择、流式消息、
  操作栏（复制/重试/耗时），并依赖 `#chat-scroll-area`、`#chat-content`、`#chat-footer`
  等容器；
- 直接使用 `chattpl` 会丢失这些交互，因此 chat_ui 目前保留原有页面模板。

**建议**

- `tpl_chat_thread` 支持 `composerTpl` / `messageTpl` / `welcomeTpl` 插槽；
- 或新增文档说明“chat_ui 这类富交互页面只复用 `tpl_shell` + 消息类名，
  不直接使用 `chattpl`”，避免接入方误用。

**验收**

- 文档明确 chattpl 的适用范围；
- 业务侧可以在不 fork `chattpl` 的情况下替换 composer。

## 6. `tpl_media_card` 需要动作展示方式选项

**现状**

- `tpl_media_card` 的 `actions` 固定渲染成 `vg-dropdowns` 菜单；plugins_ui 需要
  “设置 / 安装 / 移除”直接可见的按钮；
- 动作项没有 `data-uuid`，事件委托要从卡片根节点读取。

**建议**

- 增加 `actionsLayout: "dropdown" | "inline"`；
- 动作项支持 `attrs`（见第 2 条）。

**验收**

- plugins_ui 可用 `actionsLayout: "inline"` 渲染安装/移除按钮；
- 卡片根节点保留 `data-uuid`，动作点击可定位到对应插件。

---

## 业务侧验证（0.1.19，2026-12-10）

在 `dytescn/ui` 使用 `@funxdata/pages@0.0.38` + `@funxdata/template@0.1.19` 实测：

| # | 需求 | 结果 |
| --- | --- | --- |
| 1 | 整页模板插槽 / 独立骨架 | **部分通过**：`material_tpl` 等整页模板的 `slots.header/toolbar/body` 与 `pageAttrs/bodyAttrs` 可用；但 `tpl_page` / `tpl_page_body` / `tpl_page_section` 没有从 `uicomps` 导出，公开入口拿不到 |
| 2 | `tpl_action` / `tpl_add_card` 透传 | **部分通过**：`tpl_action` 的 `id` / `className` / `attrs` 正确；`tpl_add_card` 的 `id` 被 `<%=` 转义成 `id=&quot;add-btn&quot;`，`attrs` 正常 |
| 3 | `tpl_page_toolbar` 左右插槽 | 通过：`slots.toolbarLeft` / `slots.toolbarRight` 正常 |
| 4 | `tpl_app_aside` extra/footer 插槽 | 通过：`slots.extra` / `slots.footer` 正常 |
| 5 | chat composer / thread body 插槽 | 通过：`chattpl` 的 `threadList` / `header` / `message` / `welcome` / `composer` 插槽正常，`chat_ui` 已据此完成迁移 |
| 6 | `tpl_media_card` inline actions | 通过：`actionsLayout: "inline"` 输出 `tpl-card-tools-inline`，动作 `id` 正常 |

复现 1：`tpl_page` 不在 `@funxdata/template/uicomps` 的导出列表中。

复现 2：

```ts
const html = await tpl.renderString(tpl_add_card, {
  key: "add", title: "新建", id: "add-btn", attrs: { "data-a": "b" },
});
// id=&quot;add-btn&quot; data-a="b"
```

## 影响

- 当前 `dytescn/ui` 的页面壳已改为“手动 include 组件”的方式，功能可用，
  但无法复用整页模板；
- 上述插槽/透传能力补齐后，material_ui、plugins_ui、setting_ui、workspace_ui、
  init_ui 可以逐步切到整页模板；
- chat_ui 需要单独确认 chattpl 的定位。
