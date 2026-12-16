# drawer 抽屉

`comps/feedback/drawer/tpl.ts` 提供 `tpl_drawer`：基于原生 `<dialog>` 的侧边浮层，
适合设置、详情、筛选等不离开当前页面的场景；旧项目编辑抽屉 `tpl_drawer_form` 继续保留。

## 用法

```ts
import { tpl_drawer } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_drawer, {
  id: "drawer-example",
  title: "筛选条件",
  placement: "end",
  size: "md",
  body: "<p>表单内容</p>",
  footer:
    '<button class="vg-btn" type="button" data-drawer-close>重置</button>' +
    '<button class="vg-btn btn-type-brand" type="button">应用</button>',
});
```

渲染结果使用原生 `<dialog>` 与抽屉结构类，可直接调用浏览器原生方法打开 / 关闭：

```ts
const dialog = document.getElementById("drawer-example") as HTMLDialogElement;
dialog.showModal(); // 模态（默认：遮罩 + 焦点锁定）
dialog.close();
```

触发按钮可声明 `data-drawer-toggle` 或 `data-drawer-target` 指向抽屉选择器，
关闭按钮统一输出 `data-drawer-close`，由行为层（或文档演示层 `src/hydrate.ts`）绑定。

## 参数

| 字段 | 说明 | 默认 |
| --- | --- | --- |
| `id` | 抽屉 id，用于触发按钮与 `aria-labelledby` 关联 | `vg-drawer` |
| `title` | 标题文案；为空时不渲染标题节点 | — |
| `body` | 内容 HTML（插槽） | — |
| `footer` | 底部操作 HTML（插槽） | — |
| `placement` | 出现位置：`start` / `end` / `top` / `bottom` / `fullscreen` | `end` |
| `side` | 兼容旧字段：`start` / `end`，等价于 `placement` | — |
| `size` | 尺寸档位：`sm` / `md` / `lg`（左右为宽度，上下为高度） | — |
| `backdrop` | `true` / `static`（遮罩点击不关闭）/ `false`（无遮罩） | `true` |
| `keyboard` | 是否允许 `Esc` 关闭 | `true` |
| `scroll` | 是否允许背景滚动（配合 `backdrop=false` 为非模态） | `false` |
| `sheet` | 底部 sheet 样式，配合 `placement="bottom"` | `false` |
| `translucent` | 半透明毛玻璃面板 | `false` |
| `instant` | 跳过打开 / 关闭动画 | `false` |
| `dark` | 深色面板外观 | `false` |
| `open` | 静态打开态：输出原生 `open` 属性（文档预览用） | `false` |
| `labelledby` | 标题节点 id，默认 `${id || "vg-drawer"}-title` | — |
| `ariaLabel` | 无标题时的 `aria-label` | `抽屉` |
| `closeLabel` | 关闭按钮 `aria-label` | `关闭` |

## 位置与尺寸

| 类名 | 说明 |
| --- | --- |
| `vg-drawers--start` | 左侧抽屉 |
| `vg-drawers--end` | 右侧抽屉（默认） |
| `vg-drawers--top` | 顶部抽屉，占满宽度 |
| `vg-drawers--bottom` | 底部抽屉，占满宽度 |
| `vg-drawers--fullscreen` | 全屏抽屉 |
| `vg-drawers--sm` / `--md` / `--lg` | 窄 / 中 / 宽档位 |
| `vg-drawers--sheet` | 底部 sheet：移动端贴底全宽，桌面端居中限宽 |
| `vg-drawers--translucent` | 半透明毛玻璃面板 |
| `vg-drawers--instant` | 跳过打开 / 关闭动画 |
| `vg-drawers--dark` | 深色面板 |

## 结构与无障碍

- 根节点为原生 `<dialog class="vg-drawers ...">`，使用 `showModal()` 时自带焦点锁定、遮罩与顶层渲染；
- 头部 `vg-drawers-header` 内输出 `vg-drawers-title` 与关闭按钮 `data-drawer-close`；
- 标题存在时通过 `aria-labelledby` 关联，无标题时输出 `aria-label`；
- 内容区 `.vg-drawers-body` 过长时内部滚动，头部与底部固定；
- `data-drawer-backdrop` / `data-drawer-keyboard` / `data-drawer-scroll` 供行为层读取；
- 动画遵循 `prefers-reduced-motion`，也可以使用 `instant: true` 明确关闭。

## 行为层参考

```ts
const dialog = document.querySelector<HTMLDialogElement>("#drawer-example")!;
const backdrop = dialog.dataset.drawerBackdrop; // true / static / false

document.querySelector("[data-drawer-toggle]")?.addEventListener("click", () => {
  if (dialog.open) return dialog.close();
  if (dialog.dataset.drawerScroll === "true" || backdrop === "false") {
    dialog.show(); // 非模态：不锁定背景滚动
  } else {
    dialog.showModal();
  }
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog && backdrop !== "static" && backdrop !== "false") {
    dialog.close();
  }
});

dialog.addEventListener("cancel", (event) => {
  if (dialog.dataset.drawerKeyboard === "false") event.preventDefault();
});
```

## 示例

```html
<button class="vg-btn" type="button" data-drawer-toggle data-drawer-target="#drawer-example">
  打开设置抽屉
</button>

<dialog class="vg-drawers vg-drawers--end"
        id="drawer-example"
        aria-labelledby="drawer-example-title"
        data-drawer-backdrop="true"
        data-drawer-keyboard="true"
        data-drawer-scroll="false">
  <div class="vg-drawers-header">
    <h5 class="vg-drawers-title" id="drawer-example-title">筛选条件</h5>
    <button class="vg-btn btn-icons btn-size-sm" type="button" data-drawer-close aria-label="关闭">
      <i class="vg-icon icon-close" aria-hidden="true"></i>
    </button>
  </div>
  <div class="vg-drawers-body">
    <p>表单 / 筛选内容</p>
  </div>
  <div class="vg-drawers-footer">
    <button class="vg-btn" type="button" data-drawer-close>重置</button>
    <button class="vg-btn btn-type-brand" type="button">应用</button>
  </div>
</dialog>
```

## 与 dialog 的选择

| 场景 | 推荐 |
| --- | --- |
| 简短确认 | `dialog` |
| 长表单、筛选、详情 | `drawer` |
| 需要边看列表边编辑 | `drawer` |
| 强中断、必须立即处理 | `dialog` |

## 样式变量

样式由 `funxdata/stylesheet` 的 `styles/components/drawer.scss` 提供；可在 `.vg-drawers`
上覆盖 `--vg-drawer-width`、`--vg-drawer-height`、`--vg-drawer-max-width`、
`--vg-drawer-bg`、`--vg-drawer-color`、`--vg-drawer-backdrop-bg`、
`--vg-drawer-transition-duration` 等变量调整尺寸、配色与动画时长。
