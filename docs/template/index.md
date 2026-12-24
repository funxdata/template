# 页面模板说明

页面模板属于 `template/` 层，是三层结构的最上层：由 `comps/` 组件和 `element/` 元素
组合出完整页面布局与数据契约。依赖方向：`element ← comps ← template`，
详见 [`../guide/architecture.md`](../guide/architecture.md)。

所有页面模板位于 `template/`，通过 `registerTemplates(tpl)` 注册后，
用 `app_tpl` 的 `page` / `pageData` 动态组合。

## 模块文档

| 模块 | 文档 |
| --- | --- |
| app | [`app.md`](./app.md) |
| material | [`material.md`](./material.md) |
| project | [`project.md`](./project.md) |
| workspace | [`workspace.md`](./workspace.md) |
| setting | [`setting.md`](./setting.md) |
| docs | [`docs.md`](./docs.md) |
| chat | [`chat.md`](./chat.md) |
| list | [`list.md`](./list.md) |
| form | [`form.md`](./form.md) |
| dashboard | [`dashboard.md`](./dashboard.md) |
| result | [`result.md`](./result.md) |
| exception | [`exception.md`](./exception.md) |
| detail | [`detail.md`](./detail.md) |
| skills | [`skills.md`](./skills.md) |
| taskflows | [`taskflows.md`](./taskflows.md) |
| migration | [`migration.md`](./migration.md) |

---

## 1. 总览

| 模板名 | 文件 | 对应项目页面 | 主要结构 |
| --- | --- | --- | --- |
| `app_tpl` | `template/app/index.ts` | `init_ui/app.html` | 侧栏 + 主内容 |
| `material_tpl` | `template/material/index.ts` | `material_ui` | 页头 → 工具条 → 类型标签 → 卡片网格 |
| `project_tpl` | `template/project/index.ts` | `workspace_ui` 所有项目 | 页头 → 搜索/筛选/分页 → 新建卡 + 项目卡 |
| `workspace_tpl` | `template/workspace/index.ts` | `workspace_ui` 工作区 | 页头 → 文件/设置标签 + 面包屑 → 设计文件卡 |
| `setting_tpl` | `template/setting/index.ts` | `setting_ui` / `init_ui` / `workspace_ui` | 页头 → 标签页 → 设置列表 → 软件分组 |
| `docs_tpl` | `template/docs/index.ts` | 数据驱动说明页；当前演示站由 `src/app.ts` 加载 docs 下的 md | 顶部导航 + 分类侧栏 + 内容 |
| `chattpl` | `template/chat/index.ts` | `chat_ui` | 三栏聊天（沿用原组件） |
| `list_tpl` | `template/list/index.ts` | 后台列表页 | 标题 → tabs → 工具栏 → 表格 → 分页 |
| `form_tpl` | `template/form/index.ts` | 后台编辑页 | 抽屉 → 分组字段 → 底部操作 |
| `dashboard_tpl` | `template/dashboard/index.ts` | 工作台 | 欢迎区 → 指标卡 → 快捷操作 → 最近活动 |
| `result_tpl` | `template/result/index.ts` | 结果页 | 状态图标 → 标题/说明 → 操作 |
| `exception_tpl` | `template/exception/index.ts` | 异常页 | 状态码 → 标题/说明 → 操作 |
| `detail_tpl` | `template/detail/index.ts` | 详情页 | 页头 → 操作 → 描述字段 |
| `skills_tpl` | `template/skills/index.ts` | skills 规范列表 | 页头 → 手风琴 → Markdown 编辑模块 |
| `taskflows_tpl` | `template/taskflows/index.ts` | taskflows 任务流编辑 | 页头 → 画布（节点 + 连线）→ 节点配置（插件/方法/AI 一排 + 参数说明单独一行） |

---

## 2. 页面数据契约

公共字段（`types/page.ts` 的 `PageBase`）：

```ts
{
  title: string;
  subtitle?: string;
  actions?: PageAction[];        // 页头右侧
  toolbarActions?: PageAction[]; // 工具条右侧
  search?: { id?, placeholder?, value? };
  pagination?: { total, amount, num };
  empty?: { title?, description?, icon? };
}
```

### `material_tpl`

```ts
{
  ...PageBase,
  size?: CardSize;             // 卡片与网格尺寸，默认 sm
  tabs?: TabItem[];            // 全部 / 图片 / 视频 / 文档
  items?: MediaCardItem[];     // id, name, cover, type_icon, updated_at, actions, size?
  filters?: PageAction[];      // 工具条左侧筛选
}
```

包含：`tpl_page_header`、`tpl_page_toolbar`、`tpl_tabs`、`tpl_media_grid`、`tpl_page_empty`。

### `project_tpl`

```ts
{
  ...PageBase,
  size?: CardSize;             // 卡片与网格尺寸，默认 md
  items?: ProjectCardItem[];   // uuid, name, cover, icon, updated_at, href, size?
  addCard?: { key, title, icon?, size? };
  filters?: PageAction[];      // 已归档等
}
```

`tpl_project_grid` 在没有项目时仍会渲染「新建卡」。

### `workspace_tpl`

```ts
{
  ...PageBase,
  size?: CardSize;             // 卡片与网格尺寸，默认 md
  project?: { uuid?, name, description? };
  tabs?: TabItem[];            // 文件 / 设置
  activeTab?: string;
  breadcrumbs?: BreadcrumbItem[];
  files?: DesignFileItem[];    // name, cover, icon_svg, updated_at_display, actions, size?
}
```

工具条里同时放标签页、面包屑和新建按钮，窄屏自动换行。

### `setting_tpl`

```ts
{
  ...PageBase,
  tabs?: TabItem[];            // 通用 / 设计软件 / 成员
  activeTab?: string;
  items?: SettingItem[];       // 基础设置行
  groups?: Array<{ key, title, extra?, items: SettingItem[] }>;
}
```

`SettingItem` 支持：`value`、`description`、`avatar`、`button`、`danger`、`input`、`accept`。
危险操作只需给按钮 `variant: "error"`。

### `docs_tpl`

```ts
{
  title, subtitle?,
  sections: Array<{
    key, title, extra?,
    items: Array<{ name, desc, path? }>
  }>;
}
```

用于内部文档页/演示页，把「模块介绍」和「版面」放在一起。
当前演示站由 `src/app.ts` 直接加载 `docs/` 下的 md；`docs_tpl` 保留为数据驱动说明页。

### `skills_tpl`

```ts
{
  title, subtitle?, addAction?,
  items?: Array<{
    key?, name, summary?,
    content?, html?, open?, disabled?, readOnly?, rows?,
    remove?, removeAction?
  }>;
  empty?: { title?, description?, icon? };
}
```

页头右侧默认输出「添加」按钮（`addAction: false` 可隐藏，传入 `PageAction` 可覆盖）。
每个条目头部最左侧默认输出 x 图标删除按钮（`icon-close`、`color-error`、`mr-12` 拉开间距；`remove: false` 可隐藏，`removeAction` 可改 action）。

条目头部显示名称与简介，展开后内容区为 `tpl_markdown_editor`（编辑 / 预览标签 +
textarea + 预览区）。无条目时渲染 `tpl_page_empty`。

### `taskflows_tpl`

```ts
{
  ...PageBase,
  name?, description?, selectedStep?,
  pluginOptions?: string[],
  methodOptions?: string[],
  steps?: Array<{
    key?, plugin?, method?, useAI?: boolean,
    params?, html?, position?: { x, y }, disabled?, readOnly?, rows?
  }>;
  edges?: Array<{ source, target, label? }>;
  addStepAction?: PageAction | false;
  saveAction?: PageAction | false;
  runAction?: PageAction | false;
}
```

页头右侧默认输出「添加步骤」「保存」「运行」；主体第一块为流程画布（节点 + SVG 连线层），
下方为节点配置面板：插件（可输入搜索）、方法选择、是否调用 AI 排成一排，
输入输出参数说明（Markdown）单独一行。点击画布节点切换选中步骤并编辑对应字段。
`edges` 缺省按步骤顺序串联；无步骤时渲染 `tpl_page_empty`。

### `app_tpl`

```ts
{
  aside: {
    brand?, logo?, home?,
    items: NavItem[],
    user?: { name?, avatar?, href? }
  };
  page: string;                       // 已注册的页面模板名
  pageData: Record<string, unknown>;  // 页面数据
}
```

---

## 3. 渲染示例

```ts
import type { Tpl } from "@funxdata/pages/tplstype";
import { app_tpl } from "@funxdata/template/uitpl";
import { registerTemplates } from "./templates.ts";

const tpl = (globalThis as any).TplToHtml as Tpl;
registerTemplates(tpl);

const html = await tpl.renderStringAsync(app_tpl, {
  aside: {
    logo: "/logo.png",
    home: "#material",
    items: [
      { href: "#material", icon: "icon-folder-on", title: "素材", active: true },
      { href: "#setting", icon: "icon-setting", title: "设置" },
    ],
    user: { name: "funxdata", avatar: "/avatar.png" },
  },
  page: "material_tpl",
  pageData: {
    title: "素材管理",
    search: { placeholder: "搜索素材" },
    tabs: [{ key: "all", title: "全部", active: true }],
    items: [],
    empty: { title: "暂无素材", description: "点击右上角上传" },
  },
});

document.getElementById("app")!.innerHTML = html;
```

---

## 4. 新增一个页面

1. 先判断页面需要的区块是否已有 `comps`；没有就先补 `comps`（需要的基础元素再补 `element`），
   不要在页面模板里堆重复 HTML。
2. 在 `template/<name>/index.ts` 写模板，使用 `tpl-*` 结构类与已有组件 include。
3. 在同文件导出 `<Name>PageData` 类型，继承 `PageBase`。
4. 在 `template/index.ts` 导出模板与类型。
5. 在 `src/templates.ts` 的 `templates` 注册表加一项。
6. 在 `docs/template/` 添加页面 md，并在 `src/app.ts` 的 `DOC_GROUPS` 登记。
7. 在 `docs/guide/style-binding.md` 补 class 映射；需要新样式时到 `funxdata/stylesheet` 提 issue/PR。

约束：

- 页面模板不重复实现 `comps` 内部结构；能 `include` 就 `include`。
- 页面模板不写 `fetch`、不绑定事件；交互通过 `data-action` 交给业务层。
- 页面模板不写死颜色，颜色只引用 token。
- 页面模板不加入场动画。
