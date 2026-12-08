/** 图片预览项。 */
export type ImagePreviewItem = {
  src: string;
  alt?: string;
  title?: string;
  description?: string;
};

/** 图片预览数据。 */
export type ImagePreviewData = {
  /** 图片列表；只传 src 时自动生成单项 */
  images?: ImagePreviewItem[];
  /** 单图快捷字段 */
  src?: string;
  alt?: string;
  title?: string;
  /** 信息侧栏文本 */
  sidebar?: string;
  /** 以 PDF 容器展示 */
  pdf?: boolean;
  /** PDF 内容（已消毒的 HTML） */
  pdfContent?: string;
  /** 当前索引 */
  index?: number;
  /** 是否默认展示预览层，默认 false（由触发器打开） */
  open?: boolean;
};
