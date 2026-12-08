# 模板文档

`@funxdata/template` 的文档入口，按四类组织：

| 分类 | 内容 |
| --- | --- |
| [guide](./index.md) | 项目定位、三层架构、规范、布局、样式契约与发布 |
| [ele](../ele/index.md) | 最小元素模板，每个元素一份 md |
| [comps](../comps/index.md) | 组合组件模板，每个组件一份 md |
| [template](../template/index.md) | 页面模板与数据契约，每个页面一份 md |

## 快速开始

```ts
import type { Tpl } from "@funxdata/pages/tplstype";
import { app_tpl } from "@funxdata/template/uitpl";
import { registerTemplates } from "./templates.ts";

const tpl = (globalThis as any).TplToHtml as Tpl;
registerTemplates(tpl);

const html = await tpl.renderStringAsync(app_tpl, {
  aside: { logo, home: "#material", items: navItems, user },
  page: "material_tpl",
  pageData: { title: "素材管理" },
});
document.getElementById("app")!.innerHTML = html;
```

本地演示：

```bash
deno task view
```

默认打开 `docs/guide/index.md`，侧栏按 guide / ele / comps / template 加载模块文档；
路由由 `@funxdata/pages` 的 `GlobalPagesRouter` 管理，每个文档路径注册一个 Route。
旧地址 `#material`、`#project`、`#workspace`、`#setting` 会映射到对应的页面模板文档。

## 分层

`element` → `comps` → `template`，依赖只能从下往上：

| 层 | 回答的问题 | 例子 |
| --- | --- | --- |
| `element/` | 这是一个什么基础元素？ | 按钮、图标、链接、滑块 |
| `comps/` | 这些元素组合成了什么可复用区块？ | 聊天输入区、导航列表、卡片、对话框 |
| `template/` | 整个页面长什么样、需要哪些数据？ | 文档页、素材页、项目列表页 |

详见 [`architecture.md`](./architecture.md)。

## 规范与约定

- [项目规范](./standards.md)：项目定位、目录职责与开发规范
- [布局体系](./layout.md)：布局约定与无动画约定
- [样式来源与 class 契约](./style-binding.md)：`tpl-*`、`vg-*`、`icon-*` 的来源
- [JSR 发布](./publishing.md)：发布流程、评分项与入口文档要求
- [skills](../../skills/README.md)：开发过程中的预览与验证、模板不写内联样式
