# formate 格式化

`comps/utils/formate/` 提供日期格式化 `DxDate` 与文件大小格式化 `formatfileSize`。

## DxDate

```ts
import { DxDate } from "@funxdata/template/uicomps";

const date = new DxDate("2026-12-09T10:20:30");
date.format("YYYY-MM-DD HH:mm:ss"); // 2026-12-09 10:20:30
date.format("YYYY年MM月DD日");       // 2026年12月09日
date.is_same("day");                 // 是否是今天
date.differ();                       // 与当前时间的毫秒差
```

## formatfileSize

```ts
import { formatfileSize } from "@funxdata/template/uicomps";

formatfileSize(512);        // 512B
formatfileSize(2048);       // 2.00K
formatfileSize(1048576);    // 1.00M
```

## 输出示例

```text
2026-12-09 10:20:30
2026年12月09日
2.00K
```
