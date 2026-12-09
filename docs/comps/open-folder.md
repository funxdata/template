# open-folder 目录选择

`comps/navigation/open-folder/tpl.ts` 提供 `tpl_open_folder`：按钮组 + 路径面包屑 + 内容区 + 底部操作。

## 用法

```ts
import { tpl_open_folder } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_open_folder, {
  canGoUp: true,
  path: [
    { title: "全部文件", href: "#" },
    { title: "项目资料" },
  ],
  body: "<p>文件列表</p>",
  actions: '<button class="vg-btn">取消</button><button class="vg-btn btn-type-brand">确定</button>',
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `path` | `{ title, href? }[]` 路径面包屑 |
| `body` | 文件列表 HTML（插槽） |
| `actions` | 底部操作 HTML（插槽） |
| `canGoUp` | 为 false 时返回按钮禁用 |

无上级目录时返回按钮输出 `disabled` 与 `aria-disabled="true"`。

## 效果

```html
<div class="vg-open-folder-container">
  <div class="vg-open-folder">
    <div class="vg-open-folder-content">
      <div class="vg-open-folder-content-header">
        <div class="btn-group">
          <button class="vg-btn btn-size-sm" type="button">
            <i class="vg-icon icon-left" aria-hidden="true"></i>
          </button>
        </div>
        <div class="path">
          <ul class="vg-breadcrumbs">
            <li class="vg-breadcrumbs-li"><a href="#">全部文件</a></li>
            <li class="vg-breadcrumbs-li">项目资料</li>
          </ul>
        </div>
      </div>
      <div class="vg-open-folder-content-list">文件列表</div>
      <div class="vg-open-folder-content-footer">
        <button class="vg-btn">取消</button>
        <button class="vg-btn btn-type-brand">确定</button>
      </div>
    </div>
  </div>
</div>
```
