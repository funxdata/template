# 组件模板使用的 `vg-*` 类缺失（menus / rate / statistic / dialog / form 等）

- 线上 issue：<https://github.com/funxdata/stylesheet/issues/32>
- 状态：**已修复**（`1.2.5` 补齐 `vg-rate*`/`vg-statistic`/`vg-input-group`/`vg-drawers-module*`；
  `vg-menus`、`vg-aside-chatgpt-*` 实际已存在；`vg-img` 属旧脚本不提供样式，待 template 清理，issue 已 closed）
- 提出方：`funxdata/template`（组件模板与文档站）
- 参考版本：stylesheet `1.2.4`
- 关联：本次样式缺失扫描共 3 条，本条目为「`vg-*` 组件类」，另见「`tpl-*` 语义类」与「工具类」两条

## 现象

部分组件模板仍在输出 `vg-*` 类，但 `funxui.css` 中没有对应规则，组件在文档与页面里
没有样式。扫描到缺失 11 个：

| 类 | 来源 | 说明 |
| --- | --- | --- |
| `vg-menus` | `comps/navigation/menus/tpl.ts`、`src/hydrate.ts` | 菜单容器，模板在线使用 |
| `vg-rate` / `vg-rate-item` / `vg-rate-text` | `element/rate/index.ts`、`docs/ele/rate.md`、`src/hydrate.ts` | 评分组件 |
| `vg-statistic` | `comps/data-display/statistic/tpl.ts` | 统计卡片 |
| `vg-input-group` | `comps/feedback/dialog/extra.ts` | 对话框表单输入组 |
| `vg-drawers-module` / `vg-drawers-module-title` | `comps/forms/form/tpl.ts` | 抽屉表单分区 |
| `vg-img` | `src/imgpreview.ts` | 旧演示脚本（不进入 JSR 包） |
| `vg-aside-chatgpt-header` / `vg-aside-chatgpt-footer` | `comps/chat/legacy/asides.ts` | 旧兼容模板 |

> 注：`vg-asides`、`vg-mains`、`vg-main-doc`、`vg-headers-doc`、`vg-card`、`vg-tables`、
> `vg-btn`、`vg-input` 等旧布局/原子类在 `funxui.css` 中是存在的，只有上表这些没有。

## 影响

- `/ele/rate`、`/comps/menus`、`/comps/statistic`、`/comps/dialog`、`/comps/form`
  以及引用这些组件的整页模板（`/dashboard`、`/setting` 等）缺少对应样式；
- 评分、菜单、统计卡在文档内联预览与整页预览里都会退化成纯文本。

## 需要确认

1. 上表中「仍在使用」的 `vg-menus`、`vg-rate*`、`vg-statistic`、`vg-input-group`、
   `vg-drawers-module*` 是否计划由 `funxui.css` 补实现？
2. `vg-img`、`vg-aside-chatgpt-*` 属于旧代码/旧兼容模板，若样式包不打算保留，
   请在 README 标注废弃，`@funxdata/template` 会随旧代码一起删除。

## 建议

1. 仍在使用的 5 组 `vg-*` 在 `funxui.css` 中补齐（或给出对应的新类名与迁移说明）；
2. 废弃类在 README 标注 deprecated，并列出替代类；
3. 如果这些类属于另一个样式包，请说明包名与引入方式。

## 验收

- `funxui.css` 中能看到 `vg-menus`、`vg-rate`、`vg-rate-item`、`vg-rate-text`、
  `vg-statistic`、`vg-input-group`、`vg-drawers-module`、`vg-drawers-module-title`
  的规则（或明确的替代类）；
- `/ele/rate`、`/comps/menus`、`/comps/statistic` 的文档预览呈现正确样式。
