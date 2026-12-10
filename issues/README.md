# issues · 记录

本目录只保留待处理问题；条目实现并核对通过后，按约定删除对应文件，只在这里留结论。

最后核对：2026-12-10，版本 `0.1.19`。

## 待处理

| 线上 | 标题 | 本地文件 | 状态 |
| --- | --- | --- | --- |
| [#21](https://github.com/funxdata/template/issues/21) | 页面接入需求：整页模板插槽、动作/卡片透传与 chat composer | [`026-project-integration-slots.md`](./026-project-integration-slots.md) | open（0.1.19 业务侧验证 4/6 通过；`tpl_page*` 未导出、`tpl_add_card` id 转义待修复） |

## 外部需求

| 编号 | 目标仓库 | 标题 | 本地文件 | 状态 |
| --- | --- | --- | --- | --- |
| 021 | `funxdata/icons` | chat 图标需求：补充 image / loading / send / stop / refresh / more | [`021-chat-icons.md`](./021-chat-icons.md) | 待提交（图标已在 0.1.2 就绪；`ic.css` 仍 `application/octet-stream`，2026-12-10 核对） |
| 022 | `funxdata/stylesheet` | 整页模板样式缺失（扫描总览，已拆三条） | [`022-page-template-styles.md`](./022-page-template-styles.md) | 已修复（1.2.5） |
| 023 | `funxdata/stylesheet` | 整页模板 `tpl-*` 语义类缺失（78 个） | [`023-stylesheet-tpl-classes.md`](./023-stylesheet-tpl-classes.md) | 已修复（1.2.5，[#30](https://github.com/funxdata/stylesheet/issues/30) closed） |
| 024 | `funxdata/stylesheet` | 整页模板工具类缺失 | [`024-stylesheet-tool-classes.md`](./024-stylesheet-tool-classes.md) | 已修复（1.2.5，[#31](https://github.com/funxdata/stylesheet/issues/31) closed） |
| 025 | `funxdata/stylesheet` | 组件模板 `vg-*` 类缺失 | [`025-stylesheet-vg-classes.md`](./025-stylesheet-vg-classes.md) | 已修复（1.2.5，[#32](https://github.com/funxdata/stylesheet/issues/32) closed） |
| 026 | `funxdata/template` | 页面结构接入需求：命名插槽、动作/卡片透传、chat 自定义 composer | [`026-project-integration-slots.md`](./026-project-integration-slots.md) | open（0.1.19 验证 4/6 通过，2 项待修复；[#21](https://github.com/funxdata/template/issues/21)） |

`funxdata/stylesheet` 的 #30 / #31 / #32 已于 2026-12-09 修复并关闭，
`@funxdata/template` 已把引用升级到 `1.2.5` 并在 `/app`、`/project` 验证通过。
`funxdata/icons` 的条目等 CDN `Content-Type` 修复后再提交。

## 已归档

线上 #2–#20 共 19 个组件的实现、导出、注册与文档已在本地核对通过（2026-12-09），
条目文件已删除，结论如下：

| # | 组件 | 实现 | 文档 |
| --- | --- | --- | --- |
| 2 | accordion | `comps/data-display/accordion/tpl.ts` | `docs/comps/accordion.md` |
| 3 | avatar | `element/avatar/index.ts` | `docs/ele/avatar.md` |
| 4 | drawer | `comps/feedback/drawer/tpl.ts` | `docs/comps/drawer.md` |
| 5 | dropdown | `comps/forms/dropdown/tpl.ts` | `docs/comps/dropdown.md` |
| 6 | footer | `comps/layout/footer/tpl.ts` | `docs/comps/footer.md` |
| 7 | frame-manager | `comps/layout/frame-manager/tpl.ts` | `docs/comps/frame-manager.md` |
| 8 | header | `comps/layout/header/tpl.ts` | `docs/comps/header.md` |
| 9 | label | `element/label/index.ts` | `docs/ele/label.md` |
| 10 | main | `comps/layout/main/tpl.ts` | `docs/comps/main.md` |
| 11 | menus | `comps/navigation/menus/tpl.ts` | `docs/comps/menus.md` |
| 12 | message | `comps/feedback/message/tpl.ts` | `docs/comps/message.md` |
| 13 | model3d | `element/model3d/index.ts` | `docs/ele/model3d.md` |
| 14 | module | `comps/layout/module/tpl.ts` | `docs/comps/module.md` |
| 15 | open-folder | `comps/navigation/open-folder/tpl.ts` | `docs/comps/open-folder.md` |
| 16 | progress | `element/progress/index.ts` | `docs/ele/progress.md` |
| 17 | tooltip | `element/tooltip/index.ts` | `docs/ele/tooltip.md` |
| 18 | video | `element/video/index.ts` | `docs/ele/video.md` |
| 19 | icon | `element/icon/index.ts` | `docs/ele/icon.md` |
| 20 | images | `element/images/index.ts` | `docs/ele/images.md` |

核对项：实现文件存在、`comps/index.ts` / `element/index.ts` 已导出、`src/templates.ts`
已注册、对应文档存在。

## 线上同步

- GitHub Issues：<https://github.com/funxdata/template/issues>
- 同步时过滤 PR（含 dependabot），只记录真实 issue。
- 条目文件名沿用线上 issue 编号，格式 `NNN-<slug>.md`；本地新增且无线上编号时，
  取当前最大编号 + 1（当前最大为 #20）。
- 保留原始描述与线上讨论，并补充「位置 / 现状 / 影响 / 建议 / 验收标准」；
  处理完成后在条目末尾补「处理结果」，核对通过即删除条目文件。
