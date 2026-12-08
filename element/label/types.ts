/** 表单标签数据。 */
export type LabelData = {
  /** 标签文字 */
  text: string;
  /** 关联的输入框 id */
  for?: string;
  /** 是否显示强调标记 */
  strong?: boolean;
  /** 强调标记文字，默认「必填」 */
  strongText?: string;
  /** 是否必填（输出星号） */
  required?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
};
