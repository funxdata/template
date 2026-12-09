# layout 布局

`comps/layout/shell/tpl.ts` 提供三栏壳、会话区与单条消息。

## 模板

| 模板 | 数据 | 说明 |
| --- | --- | --- |
| `tpl_shell` | `ShellData` | `aside` + `main` + `panel` 三栏 |
| `tpl_thread` | `ThreadData` | 固定头 + 滚动消息区 + composer |
| `tpl_thread_message` | `ThreadMessage` | 单条消息，`role` 控制左右对齐 |

`tpl_shell` 的 `mainTpl` / `asideTpl` / `panelTpl` 都是已注册的模板名，
通过 `include` 组合，不依赖字符串拼接。

## 用法

```ts
import { tpl_shell } from "@funxdata/template/uicomps";

const shell = tpl.renderString(tpl_shell, {
  asideTpl: "tpl_app_aside",
  aside: { logo: "/logo.png", items: [] },
  mainTpl: "tpl_page_empty",
  main: { empty: { title: "暂无内容" } },
});
```

## 效果

```html
<main class="vg-main-doc">
  <div class="vg-card">
    <div class="vg-card-body">
      <p class="vg-card-title">三栏布局</p>
      <p class="vg-card-text">侧栏、主内容与会话区由 layout 模板组合。</p>
    </div>
  </div>
</main>
```
