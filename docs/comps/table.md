# table 表格

`comps/data-display/table/tpl.ts` 提供旧项目常用的表格结构：`vg-tables` + 表头 + 行 + 操作列，
以及表格工具栏 `tpl_table_set` / `tpl_table_setting`。

## 用法

```ts
import { tpl_table, tpl_table_set, tpl_table_setting } from "@funxdata/template/uicomps";

const table = tpl.renderString(tpl_table, {
  columns: [
    { title: "名称" },
    { title: "状态" },
  ],
  rows: [
    {
      uuid: "p-1",
      cells: [{ text: "品牌升级" }, { text: "进行中" }],
      actions: [{ title: "编辑", key: "edit" }, { title: "删除", key: "delete", danger: true }],
    },
  ],
  empty: "暂无数据",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `columns` | `{ title, width?, className? }[]`，`width` 为 `tables-width-*` |
| `rows` | `{ uuid?, cells, actions? }[]` |
| `cells` | `{ text?, html?, image?, className? }[]` |
| `actions` | `{ title, href?, key?, danger? }[]`，自动输出操作列 |
| `empty` | 空数据提示 |
| `showActions` | 是否输出操作列，默认有 actions 时输出 |

## 效果

```html
<div class="vg-tables rowcolumn flex-auto">
  <div class="vg-tables-header">
    <div class="tables-col">名称</div>
    <div class="tables-col">状态</div>
    <div class="tables-col tables-width-sm">操作</div>
  </div>
  <div class="vg-tables-body">
    <div class="tables-body-scroller">
      <div class="tables-row pages-team-manage-row">
        <div class="tables-col pages-team-manage-col">
          <div class="team-manage-namestext flex-auto row align-center color-gray-800">
            <span class="font-size-14 text-overflow">品牌升级</span>
          </div>
        </div>
        <div class="tables-col pages-team-manage-col">
          <div class="team-manage-namestext flex-auto row align-center color-gray-800">
            <span class="font-size-14 text-overflow">进行中</span>
          </div>
        </div>
        <div class="tables-col tables-width-sm">
          <div class="vg-dropdowns-modules">
            <div class="vg-dropdowns-title">
              <button class="vg-btn btn-icons" type="button"><i class="vg-icon icon-dots"></i></button>
            </div>
            <ul class="vg-dropdowns-content">
              <li class="vg-dropdowns-li">编辑</li>
              <li class="vg-dropdowns-li deletetxt">删除</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看效果；操作菜单可展开。
