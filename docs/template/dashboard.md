# dashboard 工作台

`template/dashboard/index.ts` 提供 `dashboard_tpl`：欢迎区 + 指标卡 + 快捷操作 + 最近活动，
参考 Arco Design Pro 的工作台结构。

## 数据

```ts
{
  welcome?: string;
  subtitle?: string;
  stats?: StatisticData[];
  quickActions?: Array<{ title: string; href?: string; key?: string }>;
  activities?: Array<{ title: string; time?: string }>;
}
```

## 用法

```ts
import { dashboard_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(dashboard_tpl, {
  welcome: "下午好，管理员",
  subtitle: "今天有 3 个待处理任务",
  stats: [{ title: "项目数", value: 12 }, { title: "素材数", value: 328 }],
  quickActions: [{ title: "新建项目", href: "/project/create" }],
  activities: [{ title: "创建了项目「品牌升级」", time: "10:24" }],
});
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">下午好，管理员</p>
    <p class="vg-card-text">今天有 3 个待处理任务</p>
  </div>
</div>
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">项目数</p>
    <p class="font-size-20 font-weight-lg">12</p>
  </div>
</div>
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">快捷操作</p>
    <button class="vg-btn btn-size-sm">新建项目</button>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看工作台卡片布局。
