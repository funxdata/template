# chat 图标需求：补充 image / loading / send / stop / refresh / more

- 目标仓库：`funxdata/icons`（<https://github.com/funxdata/icons/issues>）
- 提出方：`funxdata/template`（chat 模板与文档站）
- 状态：**图标已就绪，等待发布侧修复**（2026-12-09 与 `funxdata/icons` 会话同步）
- 参考版本：icons `0.1.2`（新增图标已合入）

## 发布缺陷（阻塞：0.1.1 / 0.1.2 均受影响）

`icons@0.1.1` 与 `icons@0.1.2` 的 `ic.css` 都以 `application/octet-stream` 返回，
浏览器不会把 `<link rel="stylesheet">` 应用上去，导致所有 `icon-*` 图标空白；
`icons@0.1.0` 正常返回 `text/css; charset=utf-8`。

```bash
for v in 0.1.0 0.1.1 0.1.2; do
  curl -s -o /dev/null -w "$v %{content_type}\n" \
    https://packages.funxdata.com/webs/icons/$v/ic.css
done
# 0.1.0 text/css; charset=utf-8
# 0.1.1 application/octet-stream
# 0.1.2 application/octet-stream
```

根因在发布工具的 MIME 处理：<https://github.com/dytescn/dytes/issues/42>。

在修复前，`@funxdata/template` 继续使用 `icons@0.1.0`（`index.html`、
`docs/guide/style-binding.md` 已固定 0.1.0），chat 模板也保留近似图标。
解除阻塞前**不要**升级 icons CDN 版本、**不要**替换 chat 图标，否则页面会整体空白。

## 已提供的新图标（icons@0.1.2）

码点表：<https://packages.funxdata.com/webs/icons/0.1.2/ic.json>

| 类名 | 码点（十进制） |
| --- | --- |
| `icon-image` | 61762 |
| `icon-loading` | 61784 |
| `icon-more` | 61792 |
| `icon-refresh` | 61810 |
| `icon-send` | 61817 |
| `icon-stop` | 61828 |

图标本身不再是阻塞项，剩下的只是上面的 CDN MIME 问题。

## 解除阻塞后的替换点（先记录，暂不改动）

| 文件 | 当前 | 替换为 |
| --- | --- | --- |
| `comps/chat/message/loading.ts` | `icon-anew` + `icon-spin` | `icon-loading` + `icon-spin` |
| `comps/chat/message/action-bar.ts` | `icon-anew`（重新生成） | `icon-refresh` |
| `comps/chat/message/action-bar.ts` | `icon-dots`（更多） | `icon-more` |
| `comps/chat/message/attachment.ts` | `icon-photo`（`kind: "image"` 分支） | `icon-image` |
| `comps/chat/composer/index.ts` | 发送 / 停止按钮（当前为文字） | 前缀 `icon-send` / `icon-stop` |
| `src/hydrate.ts` | 动态消息的 `icon-anew` / `icon-dots` | `icon-refresh` / `icon-more` |

替换时同步 `docs/comps/chat-*.md` 示例与 `src/preview-data.ts`，并跑 `deno check`
与 `deno lint`。

## 背景（原需求）

`comps/chat/*` 与文档示例需要下面这些语义图标，`icons@0.1.1` 的 151 个类名中没有：

| 需求类名 | 用途 | 当前替代 |
| --- | --- | --- |
| `icon-image` | 图片附件卡片 | `icon-photo`（语义接近，但附件类型判断里需要区分 image） |
| `icon-loading` | 消息加载态 | `icon-anew` + `icon-spin` |
| `icon-send` | 发送按钮 | `icon-arrow-up` |
| `icon-stop` | 停止生成 | `icon-close` |
| `icon-refresh` | 重新生成 | `icon-anew` |
| `icon-more` | 更多操作 | `icon-dots` |

## 影响

- `tpl_chat_attachment` 的 `kind: "image"` 分支没有对应图标；
- `tpl_chat_loading`、`tpl_chat_error` 的加载/重试只能在近似图标里挑；
- 发送/停止/重新生成三个高频按钮与其它模板共用图标，语义容易混淆；
- 业务侧接入时通常要自己补一份图标映射。

## 验收

- 发布侧修复 `Content-Type: text/css` 后，`icons@0.1.2` 的 `ic.css` 可被浏览器正常加载；
- `@funxdata/template` 升级到 0.1.2，并按上面的替换点换回正式图标；
- `/chat` 与文档内联预览中，加载、重新生成、更多、图片附件、发送/停止都有正确图标。
