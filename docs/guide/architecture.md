# 三层结构：element → comps → template

本库把所有模板按职责分为三层。依赖方向只能从下往上，不能反向：

```text
template/   页面模板：整页布局、页面级数据契约
   ↑ include
comps/      组合组件：由元素/其他组件组合出的可复用区块
   ↑ include
element/    最小元素：单一语义的基础 UI 元素
```

一句话区分：

| 层 | 回答的问题 | 例子 |
| --- | --- | --- |
| `element/` | 这是一个什么基础元素？ | 按钮、图标、链接、滑块 |
| `comps/` | 这些元素组合成了什么可复用区块？ | 聊天输入区、导航列表、卡片、对话框 |
| `template/` | 整个页面长什么样、需要哪些数据？ | 文档页、素材页、项目列表页 |

---

## 1. element：最小元素

### 定义

`element` 是不可再拆的单一语义 UI 元素。它只负责渲染一个基础控件，
不关心业务数据、页面布局，也不绑定事件。

### 职责

- 输出一个元素（或一组必须成对出现的标签）。
- 接收最小、扁平的数据。
- 提供稳定的 class 与 `data-*` 标记。
- 不写 `fetch`、不绑定事件、不写页面布局。

### 目录与文件

```text
element/
  <name>/
    index.ts    模板字符串导出
    types.ts    该元素的数据类型
```

### 当前清单

| 名称 | 文件 | 说明 |
| --- | --- | --- |
| `Link` | `element/link/index.ts` | 链接元素，接收 `href` / `text` / `type` / `size` |
| `button_tpl` | `element/link/button.ts` | 按钮元素，接收 `text` / `btn_type` / `btn_size` |

后续可继续按同一约定补充 `slider`、`icon`、`input`、`switch` 等最小元素。

### 示例

```ts
// element/link/button.ts
export const button_tpl: string = `
  <button class="vg-btn <%= it.btn_type || '' %> <%= it.btn_size || '' %>">
    <%= it.text || '' %>
  </button>
`;
```

### 使用方式

- 直接渲染：`tpl.renderString(button_tpl, data)`。
- 在模板中 include：需要先注册模板名，见第 7 节。

---

## 2. comps：组合组件

### 定义

`comps` 是由 `element` 和/或其他 `comps` 组合而成、具有明确布局或交互语义的
可复用区块。它负责“把元素组织起来”，但不负责整页数据编排。

### 职责

- 组合 `element` 和已有 `comps`。
- 提供区块级结构（页头、工具栏、卡片、导航、输入区）。
- 只输出 `data-action` / `data-tab` / `data-dialog-action`，不绑定事件。
- 接收区块需要的数据，不读取父级作用域。

### 目录与文件

```text
comps/
  <name>/
    tpl.ts      模板字符串（可多个导出）
    index.ts    公共导出 / 行为函数
    types.ts    数据类型（可选）
```

### 当前清单

| 目录 | 内容 |
| --- | --- |
| `comps/page/` | 页头、工具条、区块头、空状态、设置行/列表、`tpl_action` |
| `comps/nav/` | 应用侧栏、标签页、面包屑（导航列表） |
| `comps/card/` | 素材卡、项目卡、设计文件卡、新建卡、三种网格 |
| `comps/form/` | 搜索框、输入行、表单行、上传行 |
| `comps/dialog/` | 提示/确认/表单模板、`openDialog()`、旧版 `DialogBox` / `DialogPreview` |
| `comps/layout/` | `tpl_shell` 三栏壳、`tpl_thread` 会话区、`tpl_thread_message` |
| `comps/chat/` | 聊天侧栏与消息区的头/体/底 |
| `comps/chat-input/` | 聊天输入区 `chatinput_tpl` |
| `element/loading/` | 加载指示 `loading_tpl` |
| `comps/message/` | 全局提示条 `message` |
| `comps/pagination/` | 分页 `pagination` |
| `comps/select/` | 下拉选择 `select_option` |
| `comps/formate/` | `DxDate`、`formatfileSize` |
| `comps/utils/` | `getTpl()`、`uuidv4()` |

### 示例

```ts
// 组合：搜索框 + 工具条按钮 + 分页
export const tpl_page_toolbar = `
  <div class="tpl-page-toolbar">
    <% if (it.search) { %>
      <%~ include("tpl_search", it.search) %>
    <% } %>
    <% if (it.pagination) { %>
      <%~ include("tpl_pagination", it.pagination) %>
    <% } %>
  </div>
`;
```

### 使用方式

- 页面模板通过 `include("tpl_*", data)` 组合。
- 组件之间也可以互相组合，但不要跨层直接复制 HTML。
- 组件模板统一在 `src/templates.ts` 注册后，`include` 才能在同步/异步渲染中生效。

---

## 3. template：页面模板

### 定义

`template` 是完整页面结构，描述一个页面的布局、区块顺序和页面级数据契约。
它由 `comps` 与 `element` 组合而成，例如 `docs_tpl` 就是整个文档页面的结构。

### 职责

- 编排整页布局（页头、工具条、内容区、分页等）。
- 定义页面数据契约（`<Name>PageData`）。
- 组合 `comps` 和 `element`，不重复实现区块内部结构。
- 不写 `fetch`、不绑定事件。

### 目录与文件

```text
template/
  <name>/
    index.ts    页面模板 + 页面数据类型
    types.ts    复杂页面的类型拆分（可选）
```

### 命名

- 模板名：`<name>_tpl`，例如 `docs_tpl`、`material_tpl`。
- 页面数据类型：`<Name>PageData`，例如 `DocsPageData`。
- 页面模板统一从 `template/index.ts` 导出。

### 当前清单

| 模板 | 文件 | 页面 |
| --- | --- | --- |
| `app_tpl` | `template/app/index.ts` | 应用壳：侧栏 + 主内容 |
| `material_tpl` | `template/material/index.ts` | 素材管理 |
| `project_tpl` | `template/project/index.ts` | 项目列表 |
| `workspace_tpl` | `template/workspace/index.ts` | 工作区 |
| `setting_tpl` | `template/setting/index.ts` | 设置 |
| `docs_tpl` | `template/docs/index.ts` | 模板文档页（`deno task view` 默认页） |
| `chattpl` | `template/chat/index.ts` | 聊天页 |

### 示例

```ts
export type DocsPageData = PageBase & {
  sections: DocSection[];
};

export const docs_tpl: string = `
  <div class="tpl-page" data-page="docs">
    <%~ include("tpl_page_header", it) %>
    <% it.sections.forEach(function(section){ %>
      <section class="tpl-page-section">
        <%~ include("tpl_section_header", {
          title: section.title,
          extra: section.extra,
        }) %>
      </section>
    <% }) %>
  </div>
`;
```

---

## 4. 选择哪一层

| 需求 | 放的层 |
| --- | --- |
| 一个按钮、图标、链接、滑块、输入框 | `element/` |
| 搜索框 + 按钮的组合、卡片、导航列表、聊天输入区 | `comps/` |
| 整个页面的布局、页面级数据、区块顺序 | `template/` |

判断方法：

1. 只有一个语义元素，且可以被任意页面复用 → `element`。
2. 由多个元素组成，但仍是一个可复用区块 → `comps`。
3. 决定整页长什么样、需要页面数据 → `template`。

不要在 `template` 里堆重复的按钮/卡片 HTML；先看 `comps` 是否已有，
没有就先补 `comps`，`comps` 需要的基础元素再补 `element`。

---

## 5. 依赖与边界

允许的依赖：

```text
element  ←  comps  ←  template
```

- `element` 不依赖 `comps` 或 `template`。
- `comps` 可以组合 `element` 和其他 `comps`。
- `template` 可以组合 `comps` 和 `element`。
- 页面之间不互相 `include`；`app_tpl` 通过 `page` / `pageData` 动态组合。
- 不跨层复制 HTML：能 `include` 就 `include`。

---

## 6. 文件与命名约定

| 层 | 文件 | 命名 |
| --- | --- | --- |
| element | `element/<name>/index.ts` | `<name>_tpl` 或语义化 PascalCase（如 `Link`） |
| element 类型 | `element/<name>/types.ts` | 按元素命名（如 `link`、`button`） |
| comps | `comps/<name>/tpl.ts` | `tpl_<name>`，一个文件可导出多个 |
| comps 行为 | `comps/<name>/index.ts` | 小驼峰或下划线，保持与已有导出一致（如 `openDialog`、`select_option`） |
| template | `template/<name>/index.ts` | `<name>_tpl` + `<Name>PageData` |

新增导出必须同步：

- `element/index.ts` / `comps/index.ts` / `template/index.ts`
- `deno.json` 的 `exports`（如果是新的公共入口）
- `src/templates.ts`（如果需要在 `include` 中使用）
- README 与 `docs/`

---

## 7. 注册与渲染

所有页面和组件模板都通过同一个注册表进入 `TplToHtml`：

```ts
// src/templates.ts
export const templates: Record<string, string> = {
  docs_tpl,
  material_tpl,
  tpl_page_header,
  tpl_page_toolbar,
  // ...
};

export const registerTemplates = (tpl: Tpl): void => {
  const compile = tpl.compile;
  if (!compile) throw new Error("Tpl.compile is not available");

  for (const [name, source] of Object.entries(templates)) {
    const compiled = compile.call(tpl, source);
    tpl.loadTemplate(name, compiled);
    tpl.loadTemplate(name, compiled, { async: true });
  }
};
```

说明：

- `registerTemplates` 同时写入同步与异步缓存，`include` 才能生效。
- `element` 模板如果要被 `include`，也需要注册；当前 `Link` / `button_tpl`
  未加入 `src/templates.ts`，可以直接 `renderString` 使用，或在业务侧注册后 include。
- 页面模板通过 `app_tpl` 的 `page` / `pageData` 动态载入：

```ts
const html = await tpl.renderStringAsync(app_tpl, {
  aside: { logo, home: "#docs", items, user },
  page: "docs_tpl",
  pageData: docsPage,
});
```

---

## 8. 新增内容的检查清单

### 新增 element

- [ ] 是否真的只渲染一个基础元素？
- [ ] 是否接收扁平、最小数据？
- [ ] 是否没有事件绑定、没有业务请求？
- [ ] 是否在 `element/index.ts` 导出？
- [ ] 如果要在 `include` 中使用，是否在 `src/templates.ts` 注册？

### 新增 comps

- [ ] 是否由 `element` / 现有 `comps` 组合而成？
- [ ] 是否没有读取父级作用域？
- [ ] 是否只输出 `data-*` 标记？
- [ ] 是否在 `comps/index.ts` 补齐导出？
- [ ] 是否在 `src/templates.ts` 注册？

### 新增 template

- [ ] 是否是完整页面，而不是单个区块？
- [ ] 是否定义了 `<Name>PageData`？
- [ ] 是否复用 `comps`，没有重复堆 HTML？
- [ ] 是否从 `template/index.ts` 导出？
- [ ] 是否在 `src/templates.ts` 注册、在 `docs/` 下补充对应 md？
- [ ] 是否更新 `docs/template/index.md`？

---

## 9. 演示入口

`deno task view` 默认打开 `docs/guide/index.md`：

- `src/app.ts` 加载 `docs/` 下的 md，按 guide / ele / comps / template 分类展示。
- 路由使用 `@funxdata/pages` 的 `GlobalPagesRouter`：每个文档路径注册一个 Route，
  `hook` 渲染对应 md。
- 侧栏每个模块对应一份 md；md 中的 HTML 代码块会渲染为预览。
- 旧地址 `#material`、`#project`、`#workspace`、`#setting` 会映射到对应的页面模板文档。

`src/` 是文档站入口，相当于项目中的测试文件，不进入 JSR 发布包。
