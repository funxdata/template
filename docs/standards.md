# 项目规范

本文件是 template 的规范化总纲，约束本仓库提供什么、不提供什么，以及组件和页面的写法。

---

## 1. 项目定位

- 本库是**前端结构模板与组件规范库**，为业务项目提供页面骨架、组件模板和公共类型。
- **不维护样式**：CSS 统一由 [`funxdata/stylesheet`](https://github.com/funxdata/stylesheet) 提供；
  样式问题请到该仓库提 issue。
- **不维护 `tests/` 目录**：`src/` 就是演示与验证入口，相当于项目中的测试文件。
- **不发布业务代码**：`src/` 不进入 JSR 发布包。

---

## 2. 目录职责

| 目录 | 职责 | 是否发布 |
| --- | --- | --- |
| `comps/` | 组件模板与组件行为 | 是 |
| `template/` | 页面模板与页面数据类型 | 是 |
| `element/` | 基础元素模板 | 是 |
| `types/` | 公共类型与类型聚合导出 | 是 |
| `src/` | 演示、示例数据、验证入口 | 否 |
| `assets/` | 历史素材，不参与组件发布 | 否 |
| `docs/` | 规范与使用说明 | 是 |

---

## 3. 模板规范

- 模板名统一使用 `tpl_*`；页面模板使用 `<name>_tpl`。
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
- 组件模板从 `comps/` 对应文件导出，并在 `comps/index.ts` 补齐公共导出。
- 页面数据类型继承 `PageBase`，不要重复声明基类已有字段。
- 类型统一从 `types/` 聚合导出；发布包内使用相对路径导入，避免消费者解析别名失败。
- 新增导出必须同步 `deno.json` 的 `exports`、README 与相关文档。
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

- `src/` 是人工验证入口：`deno task view` 后通过 hash 切换页面
  （`#material`、`#project`、`#workspace`、`#setting`、`#docs`）。
- `src/demo.ts` 提供页面示例数据，`src/templates.ts` 负责模板注册。
- `src/` 不进入发布包；不新建 `tests/`，不写冒烟测试。
- 修改组件或页面后至少运行：

```bash
deno check $(git ls-files '*.ts')
deno lint
deno publish --dry-run --allow-slow-types --allow-dirty
```

- CI 在 push/PR 执行 `deno check` + `deno lint`；tag 发布前再次执行。

---

## 7. 变更纪律

- 不提交空壳文件、重复目录或未使用的模板。
- 删除组件/导出时同步删除其类型、注册项和文档。
- README、`docs/` 与代码保持一致；版本号与 `deno.json` 一致。
- 新增页面时按 [`pages.md`](./pages.md) 的步骤注册模板、类型与演示数据；
  新增组件时按 [`components.md`](./components.md) 的约定导出和注册。
