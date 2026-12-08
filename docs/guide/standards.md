# 项目规范

本文件是 template 的规范化总纲，约束本仓库提供什么、不提供什么，以及组件和页面的写法。
三层结构（`element/` → `comps/` → `template/`）与依赖方向见
[`architecture.md`](./architecture.md)。

---

## 1. 项目定位

- 本库是**前端结构模板与组件规范库**，为业务项目提供页面骨架、组件模板和公共类型。
- **不维护样式**：CSS 统一由 [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提供；
  样式问题请到该仓库提 issue。
- **不维护 `tests/` 目录**：`src/` 就是文档站入口，相当于项目中的测试文件。
- **不发布业务代码**：`src/` 不进入 JSR 发布包。

---

## 2. 目录职责

三层职责：

- `element/`：最小元素，单一语义，如按钮、图标、链接、滑块。
- `comps/`：组合组件，由 element 和/或其他 comps 组合，如 chat-input、nav、card。
- `template/`：页面模板，整页布局与页面数据契约，如 docs_tpl。

依赖方向只能从下往上：`element ← comps ← template`。

| 目录 | 职责 | 是否发布 |
| --- | --- | --- |
| `element/` | 最小元素模板 | 是 |
| `comps/` | 组合组件模板与组件行为 | 是 |
| `template/` | 页面模板与页面数据类型 | 是 |
| `types/` | 公共类型与类型聚合导出 | 是 |
| `src/` | 演示、示例数据、验证入口 | 否 |
| `assets/` | 历史素材，不参与组件发布 | 否 |
| `docs/` | 文档（guide / ele / comps / template） | 是 |
| `skills/` | 开发规范与操作手册 | 是 |

---

## 3. 模板规范

- `comps` 模板名使用 `tpl_*`；页面模板使用 `<name>_tpl`；`element` 使用 `<name>_tpl` 或语义化 PascalCase。
- 层级依赖：`element` 不依赖 `comps` / `template`；`comps` 可组合 `element` 和其他 `comps`；
  `template` 组合 `comps` / `element`。禁止反向依赖和跨层复制 HTML。
- 被 `include` 的模板拿到的数据就是 `it`；组合时显式包一层，例如
  `include("tpl_page_empty", { empty: it.empty })`。
- 转义输出用 `<%= %>`，原始 HTML 用 `<%~ %>`，执行语句用 `<% %>`。
- 模板只输出结构，不写 `fetch`、不绑定事件；交互统一输出
  `data-action` / `data-tab` / `data-dialog-action`，由业务层事件委托处理。
- 不写内联颜色；结构使用 `tpl-*`，控件使用 `vg-*`。
- 保持 HTML 标签闭合与嵌套正确，条件分支也要保证最终结构合法。
- 不引入 transition / animation / transform 位移动画。

---

## 4. 组件与类型规范

- 新组件先复用现有 `tpl-*` 类；确实需要新结构时再新增模板。
- element/comps 模板从各自目录导出，并在 `element/index.ts` / `comps/index.ts` 补齐公共导出。
- 页面数据类型继承 `PageBase`，不要重复声明基类已有字段。
- 类型统一从 `types/` 聚合导出；发布包内使用相对路径导入，避免消费者解析别名失败。
- 新增导出必须同步 `deno.json` 的 `exports`、README 与相关文档。
- 每个发布入口文件顶部使用 `/** ... @module */`；导出符号必须有 JSDoc，
  以维持 JSR 的模块文档和符号文档覆盖率。
- 运行时通过 `getTpl()` 获取 `TplToHtml`，不在模块顶层缓存。

---

## 5. 样式规范

- **不在本仓库新增 CSS、`styles/` 目录或样式注入函数。**
- 业务项目直接引用 `funxdata/stylesheet` 的发布产物。
- 需要新 class、token、间距、响应式或修复样式问题时，到
  [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提 issue/PR。
- 本仓库只维护 class 契约，见 [`style-binding.md`](./style-binding.md)。

---

## 6. 演示与验证规范

- `src/` 是文档站入口：`deno task view` 默认打开 `docs/guide/index.md`，
  侧栏按 guide / ele / comps / template 加载模块文档；旧地址 `#material` 等会映射到
  对应的页面模板文档。
- 每个 element / comps / template 模块在 `docs/` 下有对应 md；md 中的 HTML 代码块
  会渲染为预览，套用 stylesheet 样式。
- `src/` 不进入发布包；不新建 `tests/`，不写冒烟测试。
- 开发过程中直接修改，不自行启动预览或截图，由用户在已运行的页面确认；
  详见 [`../../skills/no-verify-during-dev.md`](../../skills/no-verify-during-dev.md)。
- 发布前执行：

```bash
deno check $(git ls-files '*.ts')
deno lint
deno publish --dry-run --allow-slow-types --allow-dirty
```

- CI 在 push/PR 执行 `deno check` + `deno lint`；tag 发布前再次执行。

---

## 7. 变更纪律

- 不提交空壳文件、重复目录或未使用的模板。
- 新增内容先判断层级：基础元素放 `element/`，可复用区块放 `comps/`，整页结构放 `template/`；
  详见 [`architecture.md`](./architecture.md)。
- 删除组件/导出时同步删除其类型、注册项和文档。
- README、`docs/` 与代码保持一致；版本号与 `deno.json` 一致。
- 新增页面时按 [`../template/index.md`](../template/index.md) 的步骤注册模板、类型与演示数据；
  新增元素时按 [`../ele/index.md`](../ele/index.md)、新增组件时按
  [`../comps/index.md`](../comps/index.md) 的约定导出和注册。
