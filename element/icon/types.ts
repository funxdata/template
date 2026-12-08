/** 图标元素数据。 */
export type IconData = {
  /** 图标名，支持 `home` 或 `icon-home` */
  name: string;
  /** 尺寸类，如 icon-size-md */
  size?: string;
  /** 可访问名称；不传时视为装饰图标 */
  label?: string;
  /** 是否旋转（加载态） */
  spin?: boolean;
};
