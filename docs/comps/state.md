# state 状态

`comps/feedback/state/tpl.ts` 提供页面加载中、页面加载失败与行内提示模板。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_page_loading` | `{ title?, description? }` | 页面加载中：spinner + 文案，输出 `role="status"` / `aria-live="polite"` |
| `tpl_page_error` | `{ title?, description?, icon?, action? }` | 页面加载失败：图标 + 文案 + 可选操作，输出 `role="alert"` |
| `tpl_alert` | `{ variant?, icon?, title?, message? }` | 行内提示，`variant` 为 `error` / `warn` / `info` / `success` |

默认文案：

- `tpl_page_loading`：`加载中…`
- `tpl_page_error`：`加载失败`
- `tpl_alert`：无默认文案，`variant` 缺省为 `info`

`tpl_page_error` 的 `action` 与 `tpl_action` 同结构（`{ key, title, variant?, ... }`），
注册模板时会自动补齐 `tpl_action`（见 [`template-registration.md`](../guide/template-registration.md)）。

## 用法

```ts
import {
  tpl_alert,
  tpl_page_error,
  tpl_page_loading,
} from "@funxdata/template/uicomps";

const loading = tpl.renderString(tpl_page_loading, {
  title: "加载中…",
  description: "正在读取项目列表",
});

const error = tpl.renderString(tpl_page_error, {
  title: "加载失败",
  description: "网络异常，请稍后重试",
  action: { key: "retry", title: "重试", variant: "brand" },
});

const alert = tpl.renderString(tpl_alert, {
  variant: "error",
  title: "保存失败",
  message: "请检查名称是否重复",
});
```

## 效果

```html
<!-- tpl_page_loading -->
<div class="tpl-state tpl-state-loading" role="status" aria-live="polite">
  <span class="tpl-state-spinner" aria-hidden="true"></span>
  <p class="tpl-state-title">加载中…</p>
  <p class="tpl-state-desc">正在读取项目列表</p>
</div>

<!-- tpl_page_error -->
<div class="tpl-state tpl-state-error" role="alert">
  <i class="vg-icon icon-tip tpl-state-icon" aria-hidden="true"></i>
  <p class="tpl-state-title">加载失败</p>
  <p class="tpl-state-desc">网络异常，请稍后重试</p>
  <button class="vg-btn btn-size-md btn-type-brand" type="button" data-action="retry">
    <span>重试</span>
  </button>
</div>

<!-- tpl_alert -->
<div class="tpl-alert tpl-alert-error" role="alert">
  <i class="vg-icon icon-tip tpl-alert-icon" aria-hidden="true"></i>
  <div class="tpl-alert-body">
    <p class="tpl-alert-title">保存失败</p>
    <p class="tpl-alert-desc">请检查名称是否重复</p>
  </div>
</div>
```

## class 契约

template 输出以下类，视觉实现由 `funxdata/stylesheet` 提供：

| 类 | 用途 |
| --- | --- |
| `tpl-state` | 页面级状态容器，与 `tpl-empty` 共用尺寸/间距 |
| `tpl-state-loading` / `tpl-state-error` | 加载中 / 加载失败 |
| `tpl-state-spinner` | 加载指示器 |
| `tpl-state-icon` | 状态图标 |
| `tpl-state-title` / `tpl-state-desc` | 标题与描述 |
| `tpl-alert` | 行内提示容器 |
| `tpl-alert-error` / `-warn` / `-info` / `-success` | 语义变体 |
| `tpl-alert-icon` | 行内提示图标 |
| `tpl-alert-body` / `tpl-alert-title` / `tpl-alert-desc` | 行内提示内容 |

## 迁移

| 下游旧写法 | 新模板 |
| --- | --- |
| `<div class="loading">加载中...</div>` | `tpl_page_loading` |
| `<div class="error">加载失败，请刷新重试</div>` | `tpl_page_error`（页面级）或 `tpl_alert variant="error"`（行内） |
| `<div class="empty-state">暂无项目</div>` | `tpl_page_empty` |
| chat 的发送失败提示 | `tpl_alert variant="error"`，需要重试按钮时用 `tpl_page_error` 的 `action` |

迁移后不再手写 `.loading` / `.error` / `.empty-state`，错误提示的 DOM、图标、
重试按钮由模板统一输出，业务只监听 `data-action`。
