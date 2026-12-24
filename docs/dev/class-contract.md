# template 输出 class 契约

本文件记录 template 输出的静态 class，以及它们与 `funxdata/stylesheet` 的分工。

- template 负责输出类名与 DOM 契约；
- stylesheet 负责视觉实现；
- 跨仓新增/改名类必须同时更新本表与 stylesheet 的 issue/实现；

校验方式：

```bash
deno task check:classes
# 可选：对比 stylesheet 产物（CLASS_CONTRACT_CSS=path/to/funxui.css）
deno run -A src/check-class-contract.ts
```

脚本会扫描 `comps/**/*.ts` 与 `template/**/*.ts` 中 `class="..."` 的静态 token（剔除 `<% ... %>` 动态片段），
检查是否登记在本表；未登记类会导致命令以非 0 退出。

动态拼接的类（如 `class="tpl-card-tools<%= ... ? ' tpl-card-tools-inline' : '' %>"` 或
`<% var cls = 'tpl-card-action' + ... %>`）由 `<% ... %>` 片段中的字符串字面量识别，
用于避免“登记但模板未输出”的误报。以 `-` 结尾的片段（如 `btn-size-`）视为动态前缀，不参与校验。

## 已知缺口

| 类名 | 输出模板 | 样式归属 | 状态 | 备注 |
| --- | --- | --- | --- | --- |
| `is-end` | `comps/layout/shell/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11） |
| `set-avatar` | `comps/forms/form/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11） |
| `tpl-aside-extra` | `comps/navigation/nav/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11） |
| `tpl-add-card--compact` | `comps/data-display/card/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11，动态输出，对应 size: sm） |
| `tpl-add-card--lg` | `comps/data-display/card/tpl.ts` | stylesheet | 待 stylesheet（大号新建卡，对应 size: lg） |
| `tpl-card--compact` | `comps/data-display/card/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11，动态输出，对应 size: sm） |
| `tpl-card--lg` | `comps/data-display/card/tpl.ts` | stylesheet | 待 stylesheet（大号卡片，对应 size: lg） |
| `tpl-card-action` | `comps/data-display/card/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11，动态输出） |
| `tpl-card-tools-inline` | `comps/data-display/card/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11，动态输出） |
| `tpl-grid--compact` | `comps/data-display/card/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11，动态输出，对应 size: sm） |
| `tpl-grid--lg` | `comps/data-display/card/tpl.ts` | stylesheet | 待 stylesheet（大号网格，对应 size: lg） |
| `vg-menus` | `comps/navigation/menus/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11） |
| `vg-tabs-btn` | `comps/navigation/nav/tpl.ts` | stylesheet | 已覆盖（stylesheet 1.2.11） |

## 结构类（`tpl-*`）

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `tpl-add-card` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-add-card-icon` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-add-card-text` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-alert` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-alert-body` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-alert-desc` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-alert-icon` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-alert-title` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-app` | `template/app/index.ts` | 已登记 |
| `tpl-app-aside` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-app-main` | `template/app/index.ts` | 已登记 |
| `tpl-aside-extra` | `comps/navigation/nav/tpl.ts` | 已覆盖（stylesheet 1.2.11） |
| `tpl-aside-footer` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-aside-item` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-aside-item-icon` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-aside-item-title` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-aside-logo` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-aside-menus` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-breadcrumbs` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-breadcrumbs-current` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-breadcrumbs-sep` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-card` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-avatar` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-body` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-cover` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-fileicon` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-main` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-meta` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-name` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-placeholder` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-tools` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-card-tools-bottom` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tpl-chat-action-bar` | `comps/chat/message/action-bar.ts`, `comps/chat/message/index.ts` | 已登记 |
| `tpl-chat-attachment` | `comps/chat/message/attachment.ts` | 已登记 |
| `tpl-chat-attachment-thumb` | `comps/chat/message/attachment.ts` | 已登记 |
| `tpl-chat-branch-picker` | `comps/chat/message/branch-picker.ts` | 已登记 |
| `tpl-chat-bubble` | `comps/chat/message/index.ts` | 已登记 |
| `tpl-chat-code` | `comps/chat/message/part.ts` | 已登记 |
| `tpl-chat-composer` | `comps/chat/composer/index.ts` | 已登记 |
| `tpl-chat-confirm` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-actions` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-code` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-desc` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-detail` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-detail-label` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-head` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-icon` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-status` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-text` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-confirm-title` | `comps/chat/message/confirm.ts` | 已登记 |
| `tpl-chat-edit-composer` | `comps/chat/message/edit-composer.ts` | 已登记 |
| `tpl-chat-error` | `comps/chat/message/error.ts` | 已登记 |
| `tpl-chat-image` | `comps/chat/message/image.ts`, `comps/chat/message/part.ts` | 已登记 |
| `tpl-chat-image-caption` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-image-desc` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-image-img` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-image-title` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-image-trigger` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-images` | `comps/chat/message/image.ts` | 已登记 |
| `tpl-chat-loading` | `comps/chat/message/loading.ts` | 已登记 |
| `tpl-chat-message` | `comps/chat/message/index.ts` | 已登记 |
| `tpl-chat-reasoning` | `comps/chat/message/reasoning.ts` | 已登记 |
| `tpl-chat-sources` | `comps/chat/message/sources.ts` | 已登记 |
| `tpl-chat-suggestions` | `comps/chat/composer/suggestions.ts` | 已登记 |
| `tpl-chat-thread` | `comps/chat/thread/index.ts` | 已登记 |
| `tpl-chat-thread-header` | `comps/chat/thread/header.ts` | 已登记 |
| `tpl-chat-thread-item` | `comps/chat/thread/list-item.ts` | 已登记 |
| `tpl-chat-thread-list` | `comps/chat/thread/list.ts` | 已登记 |
| `tpl-chat-tool-call` | `comps/chat/message/tool-call.ts` | 已登记 |
| `tpl-chat-video` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-video-caption` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-video-desc` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-video-frame` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-video-player` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-video-title` | `comps/chat/message/video.ts` | 已登记 |
| `tpl-chat-welcome` | `comps/chat/thread/welcome.ts` | 已登记 |
| `tpl-empty` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-empty-desc` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-empty-icon` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-empty-title` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-form-row` | `comps/forms/form/tpl.ts` | 已登记 |
| `tpl-grid` | `comps/data-display/card/tpl.ts`, `template/material/index.ts`, `template/project/index.ts`, `template/setting/index.ts`, `template/workspace/index.ts` | 已登记 |
| `tpl-input` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-input-label` | `comps/forms/form/tpl.ts` | 已登记 |
| `tpl-input-row` | `comps/forms/form/tpl.ts` | 已登记 |
| `tpl-page` | `template/material/index.ts`, `template/project/index.ts`, `template/setting/index.ts` 等 | 已登记 |
| `tpl-page-actions` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-body` | `comps/layout/page/tpl.ts`, `template/material/index.ts`, `template/project/index.ts` 等 | 已登记 |
| `tpl-page-header` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-heading` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-section` | `template/material/index.ts`, `template/project/index.ts`, `template/setting/index.ts` 等 | 已登记 |
| `tpl-page-section-extra` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-section-header` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-section-title` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-subtitle` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-page-title` | `comps/layout/page/tpl.ts`, `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-page-toolbar` | `comps/layout/page/tpl.ts`, `template/workspace/index.ts` | 已登记 |
| `tpl-search` | `comps/forms/form/tpl.ts` | 已登记 |
| `tpl-search-icon` | `comps/forms/form/tpl.ts` | 已登记 |
| `tpl-setting-actions` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-avatar` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-desc` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-file` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-input` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-item` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-list` | `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-main` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-setting-title` | `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `tpl-shell` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-shell-aside` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-shell-header` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-shell-main` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-shell-panel` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-state` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-desc` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-error` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-icon` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-loading` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-spinner` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-state-title` | `comps/feedback/state/tpl.ts` | 已登记 |
| `tpl-tabs` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-tabs-block` | `template/material/index.ts`, `template/setting/index.ts` | 已登记 |
| `tpl-tabs-item` | `comps/navigation/nav/tpl.ts` | 已登记 |
| `tpl-taskflow-canvas` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-canvas-panel` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-edge` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-edges` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-editor` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-fields` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 配置字段一排） |
| `tpl-taskflow-node` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-nodes` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-panel` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-port` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-taskflow-step-panel` | `template/taskflows/index.ts` | 待 stylesheet（taskflows 画布） |
| `tpl-thread` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-bubble` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-composer` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-composer-actions` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-composer-box` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-composer-input` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-message` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-meta` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-scroll` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-stack` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-thread-welcome` | `comps/layout/shell/tpl.ts` | 已登记 |
| `tpl-toolbar-right` | `comps/layout/page/tpl.ts`, `template/workspace/index.ts` | 已登记 |

## 控件兼容类（`vg-*`）

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `vg-accordion` | `comps/data-display/accordion/tpl.ts` | 已登记 |
| `vg-accordion-content` | `comps/data-display/accordion/tpl.ts` | 已登记 |
| `vg-accordion-li` | `comps/data-display/accordion/tpl.ts` | 已登记 |
| `vg-accordion-title` | `comps/data-display/accordion/tpl.ts` | 已登记 |
| `vg-avatar` | `comps/chat/message/index.ts`, `comps/forms/form/tpl.ts`, `comps/navigation/nav/tpl.ts` | 已登记 |
| `vg-avatar-bg` | `comps/chat/message/index.ts`, `comps/data-display/card/tpl.ts` | 已登记 |
| `vg-breadcrumbs` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-breadcrumbs-li` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-btn` | `comps/chat/composer/index.ts`, `comps/chat/composer/model-selector.ts`, `comps/chat/composer/suggestions.ts` 等 | 已登记 |
| `vg-card` | `comps/data-display/statistic/tpl.ts`, `template/dashboard/index.ts`, `template/detail/index.ts` 等 | 已登记 |
| `vg-card-body` | `comps/data-display/statistic/tpl.ts`, `template/dashboard/index.ts`, `template/detail/index.ts` 等 | 已登记 |
| `vg-card-tables` | `comps/layout/page/tpl.ts` | 已登记 |
| `vg-card-text` | `comps/data-display/statistic/tpl.ts`, `template/dashboard/index.ts`, `template/exception/index.ts` 等 | 已登记 |
| `vg-card-title` | `comps/data-display/statistic/tpl.ts`, `template/dashboard/index.ts` | 已登记 |
| `vg-cards` | `comps/data-display/card/tpl.ts` | 已登记 |
| `vg-dialog` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `vg-dialog-body` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `vg-dialog-box` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `vg-dialog-footer` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `vg-dialog-header` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `vg-drawers` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--bottom` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--dark` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--end` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--fullscreen` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--instant` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--lg` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--md` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--sheet` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--sm` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--start` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--top` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers--translucent` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers-body` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers-container` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers-footer` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers-header` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-drawers-module` | `comps/forms/form/tpl.ts` | 已登记 |
| `vg-drawers-module-title` | `comps/forms/form/tpl.ts` | 已登记 |
| `vg-drawers-title` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `vg-dropdown` | `comps/forms/dropdown/tpl.ts` | 已登记 |
| `vg-dropdown-content` | `comps/forms/dropdown/tpl.ts` | 已登记 |
| `vg-dropdown-divider` | `comps/forms/dropdown/tpl.ts` | 已登记 |
| `vg-dropdown-li` | `comps/forms/dropdown/tpl.ts` | 已登记 |
| `vg-dropdown-title` | `comps/forms/dropdown/tpl.ts` | 已登记 |
| `vg-dropdowns` | `comps/data-display/card/tpl.ts` | 已登记 |
| `vg-dropdowns-content` | `comps/chat/composer/model-selector.ts`, `comps/data-display/card/tpl.ts`, `comps/data-display/table/tpl.ts` 等 | 已登记 |
| `vg-dropdowns-li` | `comps/chat/composer/model-selector.ts`, `comps/forms/form/tpl.ts`, `comps/forms/select/tpl.ts` | 已登记 |
| `vg-dropdowns-modules` | `comps/chat/composer/model-selector.ts`, `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `vg-dropdowns-title` | `comps/chat/composer/model-selector.ts`, `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `vg-footer` | `comps/layout/footer/tpl.ts` | 已登记 |
| `vg-footer-links` | `comps/layout/footer/tpl.ts` | 已登记 |
| `vg-frame-manager` | `comps/layout/frame-manager/tpl.ts` | 已登记 |
| `vg-frame-manager-body` | `comps/layout/frame-manager/tpl.ts` | 已登记 |
| `vg-headers-doc` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-doc-actions` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-container` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-logo` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-menu-box` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-menu-container` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-overlay` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-headers-preview-title` | `comps/layout/header/tpl.ts` | 已登记 |
| `vg-icon` | `comps/chat/composer/index.ts`, `comps/chat/composer/model-selector.ts`, `comps/chat/composer/suggestions.ts` 等 | 已登记 |
| `vg-input` | `comps/chat/thread/list.ts`, `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` 等 | 已登记 |
| `vg-input-group` | `comps/feedback/dialog/extra.ts` | 已登记 |
| `vg-main-doc` | `comps/layout/main/tpl.ts` | 已登记 |
| `vg-mains` | `comps/layout/main/tpl.ts` | 已登记 |
| `vg-menus` | `comps/navigation/menus/tpl.ts` | 已覆盖（stylesheet 1.2.11） |
| `vg-menus-li` | `comps/navigation/menus/tpl.ts` | 已登记 |
| `vg-message` | `comps/feedback/message/tpl.ts` | 已登记 |
| `vg-module-steps` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-body` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-button` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-index` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-item` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-list` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-module-steps-title` | `comps/layout/module/tpl.ts` | 已登记 |
| `vg-open-folder` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-open-folder-container` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-open-folder-content` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-open-folder-content-footer` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-open-folder-content-header` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-open-folder-content-list` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `vg-paginations` | `comps/data-display/table/tpl.ts` | 已登记 |
| `vg-paginations-btn` | `comps/navigation/pagination/index.ts` | 已登记 |
| `vg-paginations-pages` | `comps/navigation/pagination/index.ts` | 已登记 |
| `vg-statistic` | `comps/data-display/statistic/tpl.ts` | 已登记 |
| `vg-tables` | `comps/data-display/table/tpl.ts` | 已登记 |
| `vg-tables-body` | `comps/data-display/table/tpl.ts` | 已登记 |
| `vg-tables-header` | `comps/data-display/table/tpl.ts` | 已登记 |
| `vg-tabs` | `comps/forms/form/tpl.ts` | 已登记 |
| `vg-tabs-btn` | `comps/navigation/nav/tpl.ts` | 已覆盖（stylesheet 1.2.11） |
| `vg-tabs-li` | `comps/forms/form/tpl.ts` | 已登记 |
| `vg-textarea` | `comps/forms/form/tpl.ts` | 已登记 |
| `vg-textarea-value` | `comps/chat/composer/index.ts`, `comps/chat/message/edit-composer.ts`, `comps/forms/form/tpl.ts` | 已登记 |
| `vg-tooltip` | `comps/chat/input/tpl.ts` | 已登记 |

## 旧卡片类（`cards-*`）

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `cards-content-files` | `comps/data-display/card/tpl.ts` | 已登记 |
| `cards-content-img` | `comps/data-display/card/tpl.ts` | 已登记 |
| `cards-images-container` | `comps/data-display/card/tpl.ts` | 已登记 |
| `cards-img-images` | `comps/data-display/card/tpl.ts` | 已登记 |
| `cards-img-name` | `comps/data-display/card/tpl.ts` | 已登记 |
| `cards-img-tip` | `comps/data-display/card/tpl.ts` | 已登记 |

## 文档站类（`doc-*`）

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `doc-aside` | `template/docs/index.ts` | 已登记 |
| `doc-aside-group` | `template/docs/index.ts` | 已登记 |
| `doc-aside-group-title` | `template/docs/index.ts` | 已登记 |
| `doc-aside-groups` | `template/docs/index.ts` | 已登记 |
| `doc-aside-link` | `template/docs/index.ts` | 已登记 |
| `doc-aside-list` | `template/docs/index.ts` | 已登记 |
| `doc-brand` | `template/docs/index.ts` | 已登记 |
| `doc-brand-badge` | `template/docs/index.ts` | 已登记 |
| `doc-content` | `template/docs/index.ts` | 已登记 |
| `doc-header` | `template/docs/index.ts` | 已登记 |
| `doc-header-bar` | `template/docs/index.ts` | 已登记 |
| `doc-header-inner` | `template/docs/index.ts` | 已登记 |
| `doc-header-right` | `template/docs/index.ts` | 已登记 |
| `doc-main` | `template/docs/index.ts` | 已登记 |
| `doc-nav` | `template/docs/index.ts` | 已登记 |
| `doc-shell` | `template/docs/index.ts` | 已登记 |

## 其他组件类

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `avatar-size-sm` | `comps/chat/message/index.ts`, `comps/data-display/card/tpl.ts` | 已登记 |
| `set-avatar` | `comps/forms/form/tpl.ts` | 已覆盖（stylesheet 1.2.11） |
| `set-scrollbar` | `comps/chat/input/tpl.ts`, `comps/chat/thread/index.ts`, `comps/feedback/drawer/tpl.ts` | 已登记 |

## 原子类与工具类

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `align-center` | `comps/chat/input/tpl.ts`, `comps/data-display/statistic/tpl.ts`, `comps/data-display/table/tpl.ts` 等 | 已登记 |
| `align-end` | `comps/chat/input/tpl.ts` | 已登记 |
| `bg-background` | `comps/chat/composer/index.ts`, `comps/chat/thread/index.ts`, `comps/chat/thread/list.ts` | 已登记 |
| `bg-gray-50` | `comps/chat/message/part.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `bg-white` | `comps/chat/input/tpl.ts`, `comps/feedback/drawer/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `border` | `comps/chat/composer/index.ts`, `comps/chat/message/attachment.ts`, `comps/chat/message/edit-composer.ts` 等 | 已登记 |
| `border-radius` | `comps/forms/form/tpl.ts` | 已登记 |
| `border-radius-lg` | `comps/layout/page/tpl.ts` | 已登记 |
| `border-radius-max` | `comps/chat/input/tpl.ts`, `comps/navigation/nav/tpl.ts` | 已登记 |
| `btn-block` | `comps/forms/form/tpl.ts`, `comps/forms/select/tpl.ts` | 已登记 |
| `btn-group` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `btn-icons` | `comps/chat/composer/index.ts`, `comps/chat/message/action-bar.ts`, `comps/chat/message/attachment.ts` 等 | 已登记 |
| `btn-size-lg` | `comps/forms/form/tpl.ts` | 已登记 |
| `btn-size-md` | `comps/forms/form/tpl.ts` | 已登记 |
| `btn-size-sm` | `comps/chat/composer/index.ts`, `comps/chat/composer/model-selector.ts`, `comps/chat/composer/suggestions.ts` 等 | 已登记 |
| `btn-type-brand` | `comps/chat/composer/index.ts`, `comps/chat/message/edit-composer.ts`, `comps/feedback/dialog/extra.ts` 等 | 已登记 |
| `color-gray-500` | `comps/data-display/statistic/tpl.ts`, `comps/data-display/table/tpl.ts`, `template/dashboard/index.ts` 等 | 已登记 |
| `color-gray-600` | `comps/forms/form/tpl.ts` | 已登记 |
| `color-gray-700` | `comps/feedback/dialog/extra.ts` | 已登记 |
| `color-gray-800` | `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `color-gray-900` | `comps/chat/input/tpl.ts`, `comps/feedback/drawer/tpl.ts` | 已登记 |
| `cursor-text` | `comps/chat/input/tpl.ts` | 已登记 |
| `dropdowns-width-lg` | `comps/forms/select/tpl.ts` | 已登记 |
| `error-tip` | `comps/feedback/dialog/extra.ts`, `comps/feedback/dialog/tpl.ts` | 已登记 |
| `flex` | `comps/chat/composer/index.ts`, `comps/chat/composer/suggestions.ts`, `comps/chat/message/action-bar.ts` 等 | 已登记 |
| `flex-1` | `comps/chat/thread/index.ts` | 已登记 |
| `flex-auto` | `comps/data-display/table/tpl.ts` | 已登记 |
| `flex-col` | `comps/chat/composer/index.ts`, `comps/chat/message/attachment.ts`, `comps/chat/message/edit-composer.ts` 等 | 已登记 |
| `flex-wrap` | `comps/chat/composer/index.ts`, `comps/chat/composer/suggestions.ts`, `comps/chat/input/tpl.ts` | 已登记 |
| `flex1` | `comps/chat/input/tpl.ts`, `comps/chat/message/attachment.ts`, `comps/data-display/table/tpl.ts` 等 | 已登记 |
| `font-medium` | `comps/chat/message/index.ts`, `comps/chat/message/sources.ts`, `comps/chat/message/tool-call.ts` 等 | 已登记 |
| `font-size-12` | `comps/chat/composer/model-selector.ts`, `comps/chat/message/attachment.ts`, `comps/chat/message/branch-picker.ts` 等 | 已登记 |
| `font-size-13` | `comps/feedback/dialog/extra.ts` | 已登记 |
| `font-size-14` | `comps/data-display/statistic/tpl.ts`, `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `font-size-16` | `comps/chat/input/tpl.ts` | 已登记 |
| `font-size-18` | `comps/chat/input/tpl.ts` | 已登记 |
| `font-size-20` | `comps/chat/input/tpl.ts`, `comps/data-display/statistic/tpl.ts`, `comps/feedback/drawer/tpl.ts` 等 | 已登记 |
| `font-size-24` | `template/exception/index.ts` | 已登记 |
| `font-weight-lg` | `comps/data-display/statistic/tpl.ts`, `comps/feedback/drawer/tpl.ts`, `comps/layout/page/tpl.ts` 等 | 已登记 |
| `gap-10` | `comps/layout/page/tpl.ts`, `template/dashboard/index.ts`, `template/detail/index.ts` 等 | 已登记 |
| `gap-12` | `comps/chat/input/tpl.ts` | 已登记 |
| `gap-2` | `comps/chat/composer/index.ts`, `comps/chat/composer/suggestions.ts`, `comps/chat/message/action-bar.ts` 等 | 已登记 |
| `h-36` | `comps/chat/input/tpl.ts` | 已登记 |
| `h-60` | `comps/layout/page/tpl.ts` | 已登记 |
| `h5` | `comps/layout/page/tpl.ts` | 已登记 |
| `hide` | `comps/chat/composer/model-selector.ts`, `comps/data-display/card/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `icon-anew` | `comps/chat/message/action-bar.ts`, `comps/chat/message/loading.ts` | 已登记 |
| `icon-arrow-up` | `comps/layout/shell/tpl.ts` | 已登记 |
| `icon-close` | `comps/chat/message/attachment.ts`, `comps/feedback/drawer/tpl.ts` | 已登记 |
| `icon-copy` | `comps/chat/message/action-bar.ts`, `comps/chat/message/index.ts` | 已登记 |
| `icon-dots` | `comps/chat/message/action-bar.ts`, `comps/chat/thread/header.ts`, `comps/data-display/card/tpl.ts` 等 | 已登记 |
| `icon-down` | `comps/chat/composer/model-selector.ts`, `comps/chat/message/tool-call.ts`, `comps/data-display/accordion/tpl.ts` 等 | 已登记 |
| `icon-edit` | `comps/chat/message/index.ts` | 已登记 |
| `icon-folder-off` | `comps/data-display/card/tpl.ts` | 已登记 |
| `icon-left` | `comps/chat/message/branch-picker.ts`, `comps/navigation/open-folder/tpl.ts`, `comps/navigation/pagination/index.ts` | 已登记 |
| `icon-microphone` | `comps/chat/composer/index.ts`, `comps/chat/input/tpl.ts` | 已登记 |
| `icon-paperclip` | `comps/chat/composer/index.ts` | 已登记 |
| `icon-plus` | `comps/chat/input/tpl.ts`, `comps/chat/thread/list.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `icon-right` | `comps/chat/message/branch-picker.ts`, `comps/navigation/pagination/index.ts` | 已登记 |
| `icon-save` | `template/taskflows/index.ts` | 已登记 |
| `icon-search` | `comps/forms/form/tpl.ts` | 已登记 |
| `icon-setting-horizontal` | `comps/chat/message/tool-call.ts`, `comps/chat/thread/header.ts` | 已登记 |
| `icon-spin` | `comps/chat/message/loading.ts` | 已登记 |
| `icon-thumb-down` | `comps/chat/message/action-bar.ts` | 已登记 |
| `icon-thumb-up` | `comps/chat/message/action-bar.ts` | 已登记 |
| `icon-tip` | `comps/chat/message/error.ts`, `comps/chat/message/reasoning.ts` | 已登记 |
| `icons` | `comps/navigation/menus/tpl.ts` | 已登记 |
| `input-size-lg` | `comps/forms/form/tpl.ts` | 已登记 |
| `input-size-sm` | `comps/chat/thread/list.ts` | 已登记 |
| `is-end` | `comps/layout/shell/tpl.ts` | 已覆盖（stylesheet 1.2.11） |
| `items-center` | `comps/chat/composer/index.ts`, `comps/chat/message/action-bar.ts`, `comps/chat/message/attachment.ts` 等 | 已登记 |
| `justify-between` | `comps/chat/composer/index.ts`, `comps/chat/message/tool-call.ts`, `comps/chat/thread/header.ts` 等 | 已登记 |
| `justify-center` | `comps/chat/input/tpl.ts`, `comps/chat/thread/welcome.ts`, `template/exception/index.ts` 等 | 已登记 |
| `justify-end` | `comps/chat/input/tpl.ts`, `comps/chat/message/edit-composer.ts` | 已登记 |
| `justify-space-between` | `comps/data-display/statistic/tpl.ts`, `template/dashboard/index.ts`, `template/detail/index.ts` | 已登记 |
| `justify-start` | `comps/forms/form/tpl.ts` | 已登记 |
| `label` | `comps/forms/form/tpl.ts` | 已登记 |
| `line-height-lg` | `comps/feedback/dialog/extra.ts` | 已登记 |
| `line-height-xl` | `comps/chat/input/tpl.ts` | 已登记 |
| `logo` | `comps/layout/header/tpl.ts` | 已登记 |
| `markdown-body` | `template/docs/index.ts` | 已登记 |
| `mb-12` | `comps/feedback/dialog/extra.ts`, `comps/forms/form/tpl.ts`, `template/detail/index.ts` | 已登记 |
| `mb-16` | `comps/feedback/dialog/extra.ts` | 已登记 |
| `mb-2` | `comps/data-display/card/tpl.ts` | 已登记 |
| `mb-20` | `comps/forms/form/tpl.ts` | 已登记 |
| `mb-4` | `comps/chat/input/tpl.ts` | 已登记 |
| `mb-6` | `comps/chat/input/tpl.ts` | 已登记 |
| `mb-8` | `comps/data-display/table/tpl.ts` | 已登记 |
| `mcol-4` | `comps/chat/input/tpl.ts` | 已登记 |
| `menus-bars` | `comps/navigation/menus/tpl.ts` | 已登记 |
| `ml-20` | `comps/forms/form/tpl.ts` | 已登记 |
| `ml-4` | `comps/chat/input/tpl.ts` | 已登记 |
| `mr-12` | `comps/forms/form/tpl.ts` | 已登记 |
| `mr-20` | `comps/forms/form/tpl.ts` | 已登记 |
| `mr-4` | `comps/chat/composer/model-selector.ts`, `comps/chat/composer/suggestions.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `mr-8` | `comps/forms/select/tpl.ts` | 已登记 |
| `mt-10` | `comps/chat/input/tpl.ts` | 已登记 |
| `mt-2` | `comps/chat/message/error.ts`, `comps/chat/message/index.ts`, `comps/chat/message/reasoning.ts` 等 | 已登记 |
| `mt-8` | `comps/data-display/card/tpl.ts`, `comps/forms/form/tpl.ts` | 已登记 |
| `name` | `comps/data-display/accordion/tpl.ts`, `comps/data-display/card/tpl.ts`, `comps/layout/header/tpl.ts` | 已登记 |
| `names` | `comps/data-display/card/tpl.ts`, `comps/forms/dropdown/tpl.ts` | 已登记 |
| `nav` | `comps/layout/header/tpl.ts` | 已登记 |
| `nav-li` | `comps/layout/header/tpl.ts` | 已登记 |
| `not-bg` | `comps/data-display/card/tpl.ts` | 已登记 |
| `number` | `comps/navigation/pagination/index.ts` | 已登记 |
| `outline-none` | `comps/chat/input/tpl.ts` | 已登记 |
| `overflow-hidden` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `overflow-y` | `comps/chat/input/tpl.ts`, `comps/chat/thread/index.ts`, `comps/feedback/drawer/tpl.ts` | 已登记 |
| `p-10` | `comps/feedback/drawer/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `p-2` | `comps/chat/message/attachment.ts`, `comps/chat/message/edit-composer.ts`, `comps/chat/message/error.ts` 等 | 已登记 |
| `p-20` | `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `p-3` | `comps/chat/composer/index.ts`, `comps/chat/thread/header.ts`, `comps/chat/thread/index.ts` 等 | 已登记 |
| `p-4` | `comps/chat/thread/welcome.ts` | 已登记 |
| `pages-chatgpt-screen-footer-input` | `comps/chat/input/tpl.ts` | 已登记 |
| `path` | `comps/navigation/open-folder/tpl.ts` | 已登记 |
| `pcol-20` | `comps/feedback/drawer/tpl.ts`, `comps/forms/form/tpl.ts`, `comps/layout/page/tpl.ts` | 已登记 |
| `pcol-8` | `comps/navigation/pagination/index.ts` | 已登记 |
| `pl-16` | `comps/chat/input/tpl.ts` | 已登记 |
| `position-relative` | `comps/chat/input/tpl.ts` | 已登记 |
| `pr-6` | `comps/chat/input/tpl.ts` | 已登记 |
| `pr-8` | `comps/chat/input/tpl.ts` | 已登记 |
| `prow-12` | `comps/feedback/drawer/tpl.ts` | 已登记 |
| `prow-16` | `comps/layout/page/tpl.ts` | 已登记 |
| `prow-6` | `comps/chat/input/tpl.ts` | 已登记 |
| `prow-8` | `comps/layout/page/tpl.ts` | 已登记 |
| `pt-16` | `comps/forms/form/tpl.ts` | 已登记 |
| `rounded-lg` | `comps/chat/message/attachment.ts`, `comps/chat/message/edit-composer.ts`, `comps/chat/message/error.ts` 等 | 已登记 |
| `rounded-xl` | `comps/chat/composer/index.ts` | 已登记 |
| `row` | `comps/chat/input/tpl.ts`, `comps/data-display/statistic/tpl.ts`, `comps/data-display/table/tpl.ts` 等 | 已登记 |
| `rowcolumn` | `comps/chat/input/tpl.ts`, `comps/data-display/table/tpl.ts`, `comps/feedback/drawer/tpl.ts` 等 | 已登记 |
| `select` | `comps/forms/form/tpl.ts` | 已登记 |
| `span` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tables-body-scroller` | `comps/data-display/table/tpl.ts` | 已登记 |
| `tables-col` | `comps/data-display/table/tpl.ts` | 已登记 |
| `tables-row` | `comps/data-display/table/tpl.ts` | 已登记 |
| `tables-width-sm` | `comps/data-display/table/tpl.ts` | 已登记 |
| `text` | `comps/data-display/card/tpl.ts`, `comps/forms/form/tpl.ts`, `comps/navigation/menus/tpl.ts` | 已登记 |
| `text-center` | `comps/chat/thread/welcome.ts`, `template/exception/index.ts`, `template/result/index.ts` | 已登记 |
| `text-left` | `comps/chat/input/tpl.ts`, `comps/forms/form/tpl.ts` | 已登记 |
| `text-muted-foreground` | `comps/chat/composer/model-selector.ts`, `comps/chat/message/attachment.ts`, `comps/chat/message/branch-picker.ts` 等 | 已登记 |
| `text-overflow` | `comps/chat/thread/list-item.ts`, `comps/data-display/table/tpl.ts`, `comps/forms/form/tpl.ts` 等 | 已登记 |
| `text-right` | `comps/forms/form/tpl.ts` | 已登记 |
| `text-sm` | `comps/chat/message/attachment.ts`, `comps/chat/message/error.ts`, `comps/chat/message/index.ts` 等 | 已登记 |
| `toolicons` | `comps/data-display/card/tpl.ts` | 已登记 |
| `tooltip-position-top` | `comps/chat/input/tpl.ts` | 已登记 |
| `w-105` | `comps/forms/form/tpl.ts`, `template/detail/index.ts` | 已登记 |
| `w-36` | `comps/chat/input/tpl.ts` | 已登记 |
| `w-60` | `comps/data-display/table/tpl.ts` | 已登记 |
| `w-auto` | `comps/chat/input/tpl.ts` | 已登记 |
| `word-break-all` | `comps/chat/input/tpl.ts` | 已登记 |

## 迁移业务模板类（dytescn/ui → template）

| 类名 | 输出位置 | 状态 |
| --- | --- | --- |
| `absolute` | `comps/chat/shells.ts` | 已登记 |
| `avatar-size-xs` | `comps/business/design.ts` | 已登记 |
| `btn-type-error` | `comps/business/design.ts` | 已登记 |
| `chat-slidebar-info` | `comps/chat/shells.ts` | 已登记 |
| `chat-thread-more` | `comps/chat/shells.ts` | 已登记 |
| `color-error` | `comps/business/design.ts`, `comps/business/plugin.ts` | 已登记 |
| `cursor-pointer` | `comps/chat/shells.ts` | 已登记 |
| `device-card` | `comps/business/device.ts` | 已登记 |
| `device-card-actions` | `comps/business/device.ts` | 已登记 |
| `device-card-delete` | `comps/business/device.ts` | 已登记 |
| `device-form-error` | `comps/business/device.ts` | 已登记 |
| `device-form-field` | `comps/business/device.ts` | 已登记 |
| `device-form-grid` | `comps/business/device.ts` | 已登记 |
| `device-form-label` | `comps/business/device.ts` | 已登记 |
| `device-load-more` | `comps/business/device.ts` | 已登记 |
| `device-page` | `comps/business/device.ts` | 已登记 |
| `device-password-field` | `comps/business/device.ts` | 已登记 |
| `device-password-toggle` | `comps/business/device.ts` | 已登记 |
| `device-status` | `comps/business/device.ts` | 已登记 |
| `device-type-tag` | `comps/business/device.ts` | 已登记 |
| `dropdowns-modules` | `comps/business/design.ts` | 已登记 |
| `dropdowns-modules-items` | `comps/business/design.ts` | 已登记 |
| `end-1` | `comps/chat/shells.ts` | 已登记 |
| `gap-8` | `comps/business/device.ts` | 已登记 |
| `gap-x-1` | `comps/chat/shells.ts` | 已登记 |
| `group` | `comps/chat/shells.ts` | 已登记 |
| `h-8` | `comps/chat/shells.ts` | 已登记 |
| `icon-archive` | `comps/chat/shells.ts` | 已登记 |
| `icon-delete` | `comps/business/device.ts` | 已登记 |
| `icon-eye` | `comps/business/device.ts` | 已登记 |
| `icon-history` | `comps/business/workspace.ts` | 已登记 |
| `icon-layout-left` | `comps/chat/shells.ts` | 已登记 |
| `icon-loading` | `comps/chat/shells.ts` | 已登记 |
| `icon-message` | `comps/business/device.ts` | 已登记 |
| `icon-task` | `comps/chat/shells.ts` | 已登记 |
| `input-size-md` | `comps/business/device.ts`, `comps/business/material.ts` | 已登记 |
| `is-full` | `comps/business/device.ts` | 已登记 |
| `is-registered` | `comps/business/workspace.ts` | 已登记 |
| `material-card` | `comps/business/material.ts` | 已登记 |
| `material-card-delete` | `comps/business/material.ts` | 已登记 |
| `material-card-type-icon` | `comps/business/material.ts` | 已登记 |
| `material-edit-error` | `comps/business/material.ts` | 已登记 |
| `material-edit-field` | `comps/business/material.ts` | 已登记 |
| `material-edit-form` | `comps/business/material.ts` | 已登记 |
| `material-edit-label` | `comps/business/material.ts` | 已登记 |
| `material-font-controls` | `comps/business/material.ts` | 已登记 |
| `material-font-field` | `comps/business/material.ts` | 已登记 |
| `material-font-sample` | `comps/business/material.ts` | 已登记 |
| `material-preview` | `comps/business/material.ts` | 已登记 |
| `material-preview-audio` | `comps/business/material.ts` | 已登记 |
| `material-preview-font` | `comps/business/material.ts` | 已登记 |
| `material-preview-meta` | `comps/business/material.ts` | 已登记 |
| `material-preview-meta-item` | `comps/business/material.ts` | 已登记 |
| `material-preview-stage` | `comps/business/material.ts` | 已登记 |
| `material-preview-tip` | `comps/business/material.ts` | 已登记 |
| `material-preview-unsupported` | `comps/business/material.ts` | 已登记 |
| `material-preview-unsupported-desc` | `comps/business/material.ts` | 已登记 |
| `material-preview-unsupported-title` | `comps/business/material.ts` | 已登记 |
| `material-preview-video` | `comps/business/material.ts` | 已登记 |
| `min-w-0` | `comps/chat/shells.ts` | 已登记 |
| `mt-4` | `comps/business/design.ts` | 已登记 |
| `opacity-0` | `comps/chat/shells.ts` | 已登记 |
| `overflow-y-auto` | `comps/chat/shells.ts` | 已登记 |
| `plugin-card` | `comps/business/plugin.ts` | 已登记 |
| `pt-2` | `comps/chat/shells.ts` | 已登记 |
| `px-2` | `comps/chat/shells.ts` | 已登记 |
| `px-3` | `comps/chat/shells.ts` | 已登记 |
| `py-1` | `comps/chat/shells.ts` | 已登记 |
| `relative` | `comps/chat/shells.ts` | 已登记 |
| `rounded-md` | `comps/chat/shells.ts` | 已登记 |
| `shrink-0` | `comps/chat/shells.ts` | 已登记 |
| `slidebar-context-menu` | `comps/chat/shells.ts` | 已登记 |
| `text-foreground` | `comps/chat/shells.ts` | 已登记 |
| `tpl-card-installed-badge` | `comps/business/plugin.ts` | 已登记 |
| `tpl-card-name-text` | `comps/business/plugin.ts` | 已登记 |
| `tpl-chat-flow-call-row` | `comps/chat/shells.ts` | 已登记 |
| `tpl-chat-flow-label` | `comps/chat/shells.ts` | 已登记 |
| `tpl-chat-message-files` | `comps/chat/shells.ts` | 已登记 |
| `tpl-chat-slidebar-menu` | `comps/chat/shells.ts` | 已登记 |
| `tpl-design-choose` | `comps/business/design.ts` | 已登记 |
| `tpl-design-search-field` | `comps/business/design.ts` | 已登记 |
| `tpl-design-search-input` | `comps/business/design.ts` | 已登记 |
| `tpl-design-soft-icon` | `comps/business/design.ts` | 已登记 |
| `tpl-design-soft-item` | `comps/business/design.ts` | 已登记 |
| `tpl-design-soft-meta` | `comps/business/design.ts` | 已登记 |
| `tpl-design-soft-name` | `comps/business/design.ts` | 已登记 |
| `tpl-design-soft-title` | `comps/business/design.ts` | 已登记 |
| `tpl-dialog-text` | `comps/business/workspace.ts` | 已登记 |
| `tpl-dialog-text-strong` | `comps/business/workspace.ts` | 已登记 |
| `tpl-page-empty` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-action` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-empty` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-empty-desc` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-empty-title` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-head` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-item` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-main` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-meta` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-state` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-title` | `comps/business/workspace.ts` | 已登记 |
| `tpl-screen-version` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-cover` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-empty` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-empty-desc` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-empty-title` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-head` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-item` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-log` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-main` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-meta` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-title` | `comps/business/workspace.ts` | 已登记 |
| `tpl-version-uid` | `comps/business/workspace.ts` | 已登记 |
| `truncate` | `comps/chat/shells.ts` | 已登记 |
| `txticons` | `comps/business/design.ts` | 已登记 |
| `txtvalue` | `comps/business/design.ts` | 已登记 |
| `w-full` | `comps/chat/shells.ts` | 已登记 |
| `workspace-card-menu` | `comps/business/workspace.ts` | 已登记 |
| `workspace-design-card` | `comps/business/workspace.ts` | 已登记 |
