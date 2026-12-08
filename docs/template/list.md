# list 列表页

`template/list/index.ts` 提供 `list_tpl`：标题 + tabs + 表格工具栏 + 表格 + 分页，
直接复用 `tpl_list_page`、`tpl_table`、`tpl_table_setting`、`tpl_pagination`。

## 数据

```ts
{
  title: string;
  tabs?: TabItem[];
  actions?: PageAction[];
  columns: TableColumn[];
  rows?: TableRow[];
  pagination?: PaginationInfo;
  empty?: string;
}
```

## 用法

```ts
import { list_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(list_tpl, {
  title: "门店管理",
  tabs: [{ title: "门店", href: "/store", active: true }],
  actions: [{ title: "添加门店", href: "/store/create", variant: "brand" }],
  columns: [{ title: "门店名称" }, { title: "创建人" }, { title: "状态" }],
  rows: [{
    uuid: "s-1",
    cells: [{ text: "一号店" }, { text: "admin" }, { text: "营业中" }],
    actions: [{ title: "编辑", key: "edit" }, { title: "删除", key: "delete", danger: true }],
  }],
  pagination: { total: 1, amount: 1, num: 1 },
});
```

## 效果

```html
<div class="vg-tables rowcolumn flex-auto">
  <div class="vg-tables-header">
    <div class="tables-col">门店名称</div>
    <div class="tables-col">状态</div>
    <div class="tables-col tables-width-sm">操作</div>
  </div>
  <div class="vg-tables-body">
    <div class="tables-body-scroller">
      <div class="tables-row pages-team-manage-row">
        <div class="tables-col pages-team-manage-col"><div class="team-manage-namestext flex-auto row align-center color-gray-800"><span class="font-size-14 text-overflow">一号店</span></div></div>
        <div class="tables-col pages-team-manage-col"><div class="team-manage-namestext flex-auto row align-center color-gray-800"><span class="font-size-14 text-overflow">营业中</span></div></div>
        <div class="tables-col tables-width-sm"><div class="vg-dropdowns-modules"><div class="vg-dropdowns-title"><button class="vg-btn btn-icons" type="button"><i class="vg-icon icon-dots"></i></button></div><ul class="vg-dropdowns-content"><li class="vg-dropdowns-li">编辑</li><li class="vg-dropdowns-li deletetxt">删除</li></ul></div></div>
      </div>
    </div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看列表表格效果。
