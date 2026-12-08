# Link / button_tpl 基础元素

`element/link/` 提供两个最小元素模板：链接与按钮。它们是单一语义元素，
不绑定事件，只输出结构、class 与文本。

| 模板 | 文件 | 输出 |
| --- | --- | --- |
| `Link` | `element/link/index.ts` | `<a class="btn ...">` |
| `button_tpl` | `element/link/button.ts` | `<button class="btn ...">` |

## 用法

```ts
import { Link, button_tpl } from "@funxdata/template/uiele";

const link = tpl.renderString(Link, {
  href: "#material",
  text: "素材",
  type: "btn-type-brand",
  size: "btn-size-md",
});

const button = tpl.renderString(button_tpl, {
  text: "保存",
  btn_type: "btn-type-brand",
  btn_size: "btn-size-md",
});
```

## 参数

| 模板 | 字段 | 说明 |
| --- | --- | --- |
| `Link` | `href` / `link` | 跳转地址 |
| | `text` | 链接文字 |
| | `type` | 按钮语义类 |
| | `size` | 尺寸类 |
| `button_tpl` | `text` | 按钮文字 |
| | `btn_type` | 按钮语义类 |
| | `btn_size` | 尺寸类 |

## 效果

```html
<a class="vg-btn btn-type-brand btn-size-md" href="#material">素材</a>
<button class="vg-btn">默认</button>
<button class="vg-btn btn-type-brand">主要</button>
<button class="vg-btn btn-type-error">删除</button>
<button class="vg-btn btn-size-sm">小号</button>
```

> 模板当前输出 `btn` 类，样式库最新的按钮基类是 `vg-btn`。
> 业务接入时应按 [`../guide/style-binding.md`](../guide/style-binding.md) 的 class 契约对齐。
