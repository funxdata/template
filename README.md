### @funxdata/template

基于 Deno + `@funxdata/pages` 的前端结构模板库：把页面结构做成可组合的 EJS 风格模板，
为业务项目提供页面骨架、组件模板与类型规范。

模板按 `element/`（最小元素）→ `comps/`（组合组件）→ `template/`（页面模板）三层组织，
依赖只能从下往上，详见 [`docs/guide/architecture.md`](./docs/guide/architecture.md)。

- 本库只提供结构、组件与类型契约，不维护 CSS。
- 所有样式统一由 [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提供；
  样式问题请提交到该仓库的 issues。
- `src/` 是文档站入口，相当于项目中的测试文件，不发布。

#### 安装

```bash
deno add jsr:@funxdata/template
```

```json
{
  "imports": {
    "@funxdata/template/uicomps": "jsr:@funxdata/template@^0.1.15/uicomps",
    "@funxdata/template/uitpl": "jsr:@funxdata/template@^0.1.15/uitpl",
    "@funxdata/template/uiele": "jsr:@funxdata/template@^0.1.15/uiele",
    "@funxdata/template/uicompstypes": "jsr:@funxdata/template@^0.1.15/uicompstypes",
    "@funxdata/template/uipagetypes": "jsr:@funxdata/template@^0.1.15/uipagetypes",
    "@funxdata/template/uitpltypes": "jsr:@funxdata/template@^0.1.15/uitpltypes",
    "@funxdata/template/uieletypes": "jsr:@funxdata/template@^0.1.15/uieletypes"
  }
}
```

#### 页面模板

| 模板 | 用途 | 对应项目 |
| --- | --- | --- |
| `app_tpl` | 左侧栏 + 主内容壳 | `project/init_ui` |
| `material_tpl` | 素材管理：页头/搜索/类型标签/卡片网格/分页 | `project/material_ui` |
| `project_tpl` | 项目列表：搜索/归档筛选/新建卡/卡片网格 | `project/workspace_ui` |
| `workspace_tpl` | 工作区：文件/设置标签、面包屑、设计文件卡片 | `project/workspace_ui` |
| `setting_tpl` | 设置：标签页、设置列表、设计软件分组 | `project/setting_ui` |
| `docs_tpl` | 数据驱动的模板说明页；当前演示站由 `src/app.ts` 加载 docs 下的 md | 本文档 |
| `chattpl` | 聊天：侧栏 + 消息区 + 输入区 | `project/chat_ui` |
| `list_tpl` | 列表页：标题/tabs/工具栏/表格/分页 | 后台列表页 |
| `form_tpl` | 编辑页：抽屉/分组字段/底部操作 | 后台编辑页 |
| `dashboard_tpl` | 工作台：指标卡/快捷操作/最近活动 | Arco Pro Workplace |
| `result_tpl` | 结果页：成功/警告/失败/信息 | Element Plus Result |
| `exception_tpl` | 异常页：403/404/500 | Arco Pro Exception |
| `detail_tpl` | 详情页：页头/操作/描述字段 | Arco Pro Detail |
| `skills_tpl` | skills 列表：主标题右侧添加按钮 + 标题左侧删除图标 + 手风琴头部简介 + Markdown 编辑模块 | skills 规范页 |
| `taskflows_tpl` | 任务流编辑（画布）：页头添加步骤/保存/运行 + 画布节点与连线 + 节点插件/方法/AI 一排、参数说明单独一行 | taskflows 规范页 |

#### 组件模板

组件分为 `element/`（最小元素）与 `comps/`（组合组件）两层：

- 元素：`Link`、`button_tpl`、`tpl_icon`、`tpl_label`、`tpl_image_preview`、
  `tpl_avatar`、`loading_tpl`、`tpl_model3d`、`tpl_progress`、`tpl_tooltip`、`tpl_video`、`tpl_rate`
- 骨架：`tpl_page_header`、`tpl_page_toolbar`、`tpl_section_header`、`tpl_page_empty`、`tpl_setting_list`、`tpl_list_page`
- 导航：`tpl_app_aside`、`tpl_tabs`、`tpl_breadcrumbs`、`tpl_vg_tabs`
- 卡片：`tpl_media_card`、`tpl_project_card`、`tpl_design_card`、`tpl_add_card` 及三个 `*_grid`，
  支持 `size: "sm" | "md" | "lg"` 尺寸类型（`sm` 紧凑 / `md` 默认 / `lg` 大号）；
  业务卡片 `tpl_material_card`（默认 `sm`）、`tpl_workspace_design_card`（默认 `md`）、
  `tpl_plugin_card`（默认 `lg`）同样支持 `size` 与行内覆盖；
  旧项目卡片 `tpl_project_card_v2`、`tpl_file_card`、`tpl_project_add_card`
- 表单：`tpl_search`、`tpl_input`、`tpl_form_row`、`tpl_upload_row`、`tpl_markdown_editor`；
  字段模板 `tpl_field`、`tpl_field_input`、`tpl_field_textarea`、`tpl_field_select`、
  `tpl_field_upload`、`tpl_form_section`、`tpl_form_actions`、`tpl_drawer_form`
- 表格：`tpl_table`、`tpl_table_set`、`tpl_table_setting`
- 布局：`tpl_shell`（三栏壳）、`tpl_thread`（会话区）、`tpl_thread_message`
- 聊天：`tpl_chat_thread`、`tpl_chat_thread_list`、`tpl_chat_message`、`tpl_chat_message_part`、
  `tpl_chat_composer`、`tpl_chat_action_bar`、`tpl_chat_attachment`、`tpl_chat_tool_call`、
  `tpl_chat_reasoning`、`tpl_chat_sources`、`tpl_chat_suggestions`
- 对话框：`tpl_dialog_alert`、`tpl_dialog_confirm`、`tpl_dialog_form`，以及 `openDialog()`
- 基础组件：`tpl_accordion`、`tpl_drawer`、`tpl_dropdown`、`tpl_footer`、
  `tpl_header` / `tpl_header_preview`、`tpl_main`、`tpl_menus`、`tpl_module_steps`、
  `tpl_frame_manager`、`tpl_open_folder`、`tpl_statistic`
- 工具/行为：`message`、`tpl_message`、`DxDate`、`formatfileSize`、`pagination`、`select_option`、`DialogBox`、`DialogPreview`

#### 快速开始

```ts
import type { Tpl } from "@funxdata/pages/tplstype";
import { app_tpl } from "@funxdata/template/uitpl";
import { registerTemplates } from "./templates.ts"; // 见 src/templates.ts

const tpl = (globalThis as any).TplToHtml as Tpl;
registerTemplates(tpl);

const html = await tpl.renderStringAsync(app_tpl, {
  aside: { logo, home: "#material", items: navItems, user },
  page: "material_tpl",
  pageData: {
    title: "素材管理",
    search: { placeholder: "搜索素材" },
    tabs: [{ key: "all", title: "全部", active: true }],
    items: [],
    empty: { title: "暂无素材" },
  },
});
document.getElementById("app")!.innerHTML = html;
```

模板语法：

- `<% %>` 执行
- `<%= %>` 转义输出
- `<%~ %>` 原始输出（用于 svg、已消毒的 HTML）
- `<%~ include("模板名", data) %>` 组合模板

#### 样式来源

本库不包含 `styles/` 目录，也不提供 `bindTemplateStyles()`。
`tpl-*` 结构类、`vg-*` 控件类、颜色/尺寸 token 与图标统一由
[`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 维护：

- 业务项目直接引用 stylesheet 的发布产物（`funxui.css`；文档站再加 `funxdocs.css`，
  chat 模板再加 `funxchat.css`；图标使用 `icons` 的 `ic.css`）。
- 模板只输出 class，不写颜色值、不写内联样式。
- 发现样式问题（缺失类、token、间距、响应式等）请到
  [`funxdata/stylesheet/issues`](https://github.com/funxdata/stylesheet/issues) 提交，
  不在本库修改 CSS。
- class 契约见 [`docs/guide/style-binding.md`](./docs/guide/style-binding.md)，
  布局约定见 [`docs/guide/layout.md`](./docs/guide/layout.md)。

#### 目录

```text
element/      最小元素模板（button、icon、link、slider…）
comps/        组合组件（chat-input、nav、card、dialog…）
template/     页面模板（app/material/docs_tpl…）
types/        页面与组件类型
src/          文档站入口（加载 docs 下的 md，不发布）
docs/         文档（guide / ele / comps / template）
skills/       开发规范与操作手册
```

#### 本地演示

```bash
deno task view
```

演示入口 `src/app.ts` 是文档站，默认打开 `docs/guide/index.md`；侧栏按
guide / ele / comps / template 加载对应模块的 md。路由由 `@funxdata/pages` 的
`GlobalPagesRouter` 管理，`index.html` 加载 `router.js` 与 `browser.js`。
旧地址 `#material`、`#project`、`#workspace`、`#setting` 会映射到对应的页面模板文档。

#### 页面预览

只有 `template/*` 的整页模块有独立预览页，地址只带模块名：

```
http://<host>:8864/<模块名>      例如 /chat、/dashboard、/list
```

- 整页模板本身已经是 ele + comps 的组合，渲染真实页面，演示数据见 `src/preview-data.ts`；
- 文档里 html 代码块上方的「预览 /<模块名>」按钮会在同一个浏览器里新开标签页打开对应地址；
- 顶部可返回文档、切换其他页面模块，方便连续验证；
- `ele` / `comps` 的示例不跳转，仍在文档页就地展开（「预览」/「收起预览」）。

`index.html` 直接引用 stylesheet 的发布产物，仓库内不维护样式；`src/` 只用于人工验证
模板结构与交互，不进入 JSR 发布包。

#### 规范文档

- [`docs/guide/index.md`](./docs/guide/index.md)：文档入口与分层说明
- [`docs/guide/architecture.md`](./docs/guide/architecture.md)：element → comps → template 三层结构与依赖方向
- [`docs/guide/standards.md`](./docs/guide/standards.md)：项目定位、目录职责与开发规范
- [`docs/guide/layout.md`](./docs/guide/layout.md)：布局体系与无动画约定
- [`docs/guide/style-binding.md`](./docs/guide/style-binding.md)：样式来源与 class 契约
- [`docs/guide/publishing.md`](./docs/guide/publishing.md)：JSR 发布流程、评分项与入口文档要求
- [`docs/ele/index.md`](./docs/ele/index.md)：最小元素模板（每个元素一份 md）
- [`docs/comps/index.md`](./docs/comps/index.md)：组合组件与 include/事件约定（每个组件一份 md）
- [`docs/template/index.md`](./docs/template/index.md)：页面模板与数据契约（每个页面一份 md）
- [`skills/README.md`](./skills/README.md)：开发规范与操作手册
