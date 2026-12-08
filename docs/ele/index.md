# 元素模板说明

`element/` 是最小元素层：单一语义、不可再拆的基础 UI 元素，如按钮、图标、链接、滑块。
它只负责渲染一个基础控件，不关心业务数据、页面布局，也不绑定事件。

依赖方向：`element ← comps ← template`，完整说明见
[`../guide/architecture.md`](../guide/architecture.md)。

组件全部是字符串模板，通过 `include("模板名", data)` 组合；被 include 的模板拿到的
data 就是它的 `it`。

---

## 1. element 清单

| 名称 | 文件 | 说明 |
| --- | --- | --- |
| `Link` | `element/link/index.ts` | 链接元素，接收 `href` / `text` / `type` / `size` |
| `button_tpl` | `element/link/button.ts` | 按钮元素，接收 `text` / `btn_type` / `btn_size` |

`element` 模板如果要被 `include`，需要先在 `src/templates.ts` 注册；
当前 `Link` / `button_tpl` 未注册，可直接 `renderString` 使用。

模块文档：[`link.md`](./link.md)、[`icon.md`](./icon.md)、[`label.md`](./label.md)、[`images.md`](./images.md)、[`avatar.md`](./avatar.md)、[`loading.md`](./loading.md)、[`model3d.md`](./model3d.md)、[`progress.md`](./progress.md)、[`tooltip.md`](./tooltip.md)、[`video.md`](./video.md)、[`rate.md`](./rate.md)。

---

## 2. 编写约定

- 输出一个元素，或一组必须成对出现的标签。
- 接收最小、扁平的数据。
- 提供稳定的 class 与 `data-*` 标记。
- 不写 `fetch`、不绑定事件、不写页面布局。

后续可继续按同一约定补充 `icon`、`label`、`slider`、`input`、`switch` 等最小元素。

---

## 3. 选择 element 还是 comps

| 需求 | 放哪层 |
| --- | --- |
| 一个按钮、图标、链接、滑块、输入框 | `element/` |
| 多个元素组成的可复用区块（搜索框 + 按钮、卡片、导航列表、聊天输入区） | `comps/` |
| 整页布局与页面数据 | `template/` |

判断标准与依赖方向见 [`../guide/architecture.md`](../guide/architecture.md)，
组合组件见 [`../comps/index.md`](../comps/index.md)。
