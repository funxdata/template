# issues · 记录

本目录保留待处理与已处理问题。待处理项同步自 GitHub Issues，关闭后保留结论。

最后核对：2026-12-09，版本 `0.1.15`。

## 待处理

当前没有待处理项。#2–#20 已在本地完成实现，等待线上关闭。

## 已处理

| # | 组件 | 条目 | 实现 |
| --- | --- | --- | --- |
| 2 | accordion | [`002-accordion.md`](./002-accordion.md) | `comps/accordion/tpl.ts` |
| 3 | avatar | [`003-avatar.md`](./003-avatar.md) | `element/avatar/index.ts` |
| 4 | drawer | [`004-drawer.md`](./004-drawer.md) | `comps/drawer/tpl.ts` |
| 5 | dropdown | [`005-dropdown.md`](./005-dropdown.md) | `comps/dropdown/tpl.ts` |
| 6 | footer | [`006-footer.md`](./006-footer.md) | `comps/footer/tpl.ts` |
| 7 | frame-manager | [`007-frame-manager.md`](./007-frame-manager.md) | `comps/frame-manager/tpl.ts` |
| 8 | header | [`008-header.md`](./008-header.md) | `comps/header/tpl.ts` |
| 9 | label | [`009-label.md`](./009-label.md) | `element/label/index.ts` |
| 10 | main | [`010-main.md`](./010-main.md) | `comps/main/tpl.ts` |
| 11 | menus | [`011-menus.md`](./011-menus.md) | `comps/menus/tpl.ts` |
| 12 | message | [`012-message.md`](./012-message.md) | `comps/message/tpl.ts` |
| 13 | model3d | [`013-model3d.md`](./013-model3d.md) | `element/model3d/index.ts` |
| 14 | module | [`014-module.md`](./014-module.md) | `comps/module/tpl.ts` |
| 15 | open-folder | [`015-open-folder.md`](./015-open-folder.md) | `comps/open-folder/tpl.ts` |
| 16 | progress | [`016-progress.md`](./016-progress.md) | `element/progress/index.ts` |
| 17 | tooltip | [`017-tooltip.md`](./017-tooltip.md) | `element/tooltip/index.ts` |
| 18 | video | [`018-video.md`](./018-video.md) | `element/video/index.ts` |
| 19 | icon | [`019-icon.md`](./019-icon.md) | `element/icon/index.ts` |
| 20 | images | [`020-images.md`](./020-images.md) | `element/images/index.ts` |

## 线上同步

- GitHub Issues：<https://github.com/funxdata/template/issues>
- 同步时过滤 PR（含 dependabot），只记录真实 issue。
- 条目文件名沿用线上 issue 编号，格式 `NNN-<slug>.md`；本地新增且无线上编号时，
  取当前最大编号 + 1（当前最大为 #20）。
- 保留原始描述与线上讨论，并补充「位置 / 现状 / 影响 / 建议 / 验收标准」。
- 最近同步（2026-12-09）：线上 #2–#20 共 19 个 open issue；本地已全部实现并记录
  「处理结果」，等待 GitHub 关闭。#1 `fix more` 为已关闭 PR，按约定不收录。
